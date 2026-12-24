import {
  BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, MeshBasicMaterial, PlaneGeometry, Shape, TubeGeometry, Vector3,
  type Group,
} from 'three'
import { buildGlints } from './effects'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

// Two pressed halves meet along the raised vein of each laurel leaf.
export function buildLaurels(parent: Group, m: Finishes) {
  const wreath = group(parent)
  const leaf = new BufferGeometry()
  const vertices = []
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const a = i / 10
      const b = (i + 1) / 10
      const edge = (t: number) => [sign * .145 * Math.sin(Math.PI * t), t, .19 * t * t]
      const vein = (t: number) => [0, t, .19 * t * t + .079 * Math.sin(Math.PI * t)]
      vertices.push(...vein(a), ...edge(a), ...vein(b), ...vein(b), ...edge(a), ...edge(b))
    }
  }
  leaf.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  leaf.computeVertexNormals()
  const path = new CatmullRomCurve3([
    new Vector3(1.92, -1.89, .12), new Vector3(2.51, -1.32, .19), new Vector3(2.86, -.68, .12),
    new Vector3(3.06, .31, -.08), new Vector3(2.91, 1.42, -.135),
  ])
  const stem = new TubeGeometry(path, 48, .026, 8)
  for (const sign of [-1, 1]) {
    // Give each stem its own foot outside the plate stack. During
    // assembly the whole branch unfolds about that point.
    const foot = group(wreath)
    foot.position.copy(path.points[0])
    foot.position.x *= sign
    const branch = group(foot)
    branch.scale.x = sign
    branch.position.copy(foot.position).negate()
    part(branch, stem, m.gold)
    repeat(branch, leaf, m.gold, 15, (mat, i) => {
      const u = .036 + Math.floor(i / 2) * .136
      const tangent = path.getTangentAt(u)
      const spread = i === 14 ? 0 : i % 2 ? .56 : -.68
      const angle = Math.atan2(-tangent.x, tangent.y) + spread
      const size = .545 + .193 * Math.sin(Math.PI * u)
      mat.makeRotationZ(angle).scale(new Vector3(size, size, size)).setPosition(path.getPointAt(u))
    })
  }
  return (amount: number, bend: number, breathe: number) => {
    wreath.visible = amount > .001
    if (!wreath.visible) return
    wreath.position.z = -.27 - bend
    for (const foot of wreath.children) {
      foot.rotation.x = .076 * breathe + 1.21 * (1 - amount)
      foot.scale.setScalar(amount)
    }
  }
}

// The inside edge follows the outside with a gradual taper into the bowl.
// Cast both handles from the same die.
function handle() {
  const shape = new Shape()
  shape.moveTo(1.11, 1.86)
  shape.bezierCurveTo(1.42, 1.86, 1.57, 2.10, 1.91, 2.10)
  shape.bezierCurveTo(2.26, 2.10, 2.32, 1.74, 2.19, 1.36)
  shape.bezierCurveTo(2.03, .86, 1.63, .63, 1.16, .43)
  shape.quadraticCurveTo(.87, .31, .57, .16)
  shape.lineTo(.54, .33)
  shape.bezierCurveTo(.91, .57, 1.42, .65, 1.73, 1.03)
  shape.bezierCurveTo(1.99, 1.33, 2.13, 1.95, 1.75, 1.88)
  shape.bezierCurveTo(1.56, 1.85, 1.35, 1.66, 1.11, 1.66)
  shape.closePath()
  const geo = new ExtrudeGeometry(shape, {
    depth: .126, curveSegments: 22, bevelSegments: 5, bevelSize: .04, bevelThickness: .06,
  }).translate(0, 0, -.063)
  // Very slight crown to the casting, so a glint travels along each arc.
  const { position, normal } = geo.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) - 1.28
    const y = position.getY(i) - 1.05
    const z = normal.getZ(i)
    position.setZ(i, position.getZ(i) + .17 * x * y)
    normal.setXY(i, normal.getX(i) - .17 * y * z, normal.getY(i) - .17 * x * z)
  }
  geo.normalizeNormals()
  return geo
}

// A five-point relief with alternating ridges and valleys, like a struck medal.
function star() {
  const vertices = []
  const point = (i: number) => {
    const a = i * Math.PI / 5
    const radius = i % 2 ? .258 : .54
    return [-Math.sin(a) * radius, Math.cos(a) * radius, i % 2 ? .04 : -.012]
  }
  for (let i = 0; i < 10; i++) {
    const a = point(i)
    const b = point(i + 1)
    vertices.push(0, 0, .173, ...a, ...b)
    vertices.push(...a, a[0], a[1], -.115, ...b, ...b, a[0], a[1], -.115, b[0], b[1], -.115)
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geo.computeVertexNormals()
  return geo
}

function plinth(cup: Group, m: Finishes) {
  function block(w: number, h: number, d: number, radius: number, height: number, material = m.graphite) {
    const x = w / 2 - radius
    const y = h / 2 - radius
    const rect = new Shape()
    rect.moveTo(-x, -y).lineTo(x, -y).lineTo(x, y).lineTo(-x, y).closePath()
    const depth = d - 2 * radius
    const mesh = part(cup, new ExtrudeGeometry(rect, {
      depth, bevelSize: radius, bevelThickness: radius, bevelSegments: 3,
    }).translate(0, 0, -depth / 2), material)
    mesh.position.y = height
    return mesh
  }
  block(2.11, .13, 1.66, .05, -2.114)
  block(2.01, .058, 1.56, .023, -2.033, m.gold)
  block(1.93, .458, 1.51, .063, -1.822, m.obsidian)
  const plate = block(1.427, .304, .04, .016, -1.818, m.gold)
  plate.position.z = .766
  const engraving = print(512, ctx => {
    ctx.font = 'bold 182px "Space Grotesk", sans-serif'
    ctx.fillStyle = '#39220a'
    ctx.textAlign = 'center'
    ctx.fillText('LIFTAG', 0, 65)
    for (const side of [-1, 1]) {
      ctx.beginPath()
      ctx.arc(side * 432, 0, 17, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  part(cup, new PlaneGeometry(1.423, 1.423),
    new MeshBasicMaterial({ map: engraving, alphaTest: .45 }), .79).position.y = -1.818
}

export function buildCup(parent: Group, m: Finishes) {
  const pivot = group(parent)
  pivot.rotation.x = Math.PI / 2
  pivot.position.z = .128
  const cup = group(pivot)
  cup.position.y = 1.425
  plinth(cup, m)
  const metal = group(cup)
  metal.rotation.x = -Math.PI / 2
  // Continuous flared foot, waist, bell and rolled lip, then back down
  // the inside wall. Small steps on the profile break up the reflections.
  part(metal, turn([
    [0, -1.425], [.733, -1.425], [.77, -1.415], [.789, -1.39],
    [.789, -1.345], [.776, -1.325], [.717, -1.32], [.692, -1.31],
    [.674, -1.25], [.623, -1.202], [.56, -1.173], [.48, -1.14],
    [.39, -1.091], [.31, -1.025], [.25, -.941], [.206, -.84],
    [.18, -.71], [.17, -.565], [.183, -.411], [.224, -.278],
    [.297, -.205], [.314, -.165], [.314, -.106], [.367, -.039],
    [.477, .04], [.635, .128], [.783, .242], [.906, .383],
    [.999, .544], [1.071, .735], [1.116, .953], [1.146, 1.19],
    [1.168, 1.441], [1.195, 1.702], [1.23, 1.936], [1.272, 2.104],
    [1.314, 2.207], [1.37, 2.257], [1.39, 2.294], [1.386, 2.332],
    [1.359, 2.367], [1.32, 2.38], [1.274, 2.369], [1.24, 2.332],
    [1.195, 2.204], [1.12, 1.951], [1.035, 1.36], [.974, .88],
    [.84, .522], [.595, .3], [.27, .188], [0, .172],
  ], 144), m.gold)
  ring(metal, m.gold, .235, .351, .102, -.132)
  ring(metal, m.gold, 1.204, 1.283, .054, 2.042)
  // Tiny concentric cuts at the lip and foot give a changing highlight
  // as the cup turns, with a warmer shadow under each ridge.
  ring(metal, m.gold, 1.188, 1.252, .021, 1.942)
  ring(metal, m.gold, .621, .664, .048, -1.237)
  const ear = handle()
  for (const sign of [-1, 1]) {
    const loop = part(cup, ear, m.gold)
    loop.scale.x = sign
  }
  const medal = group(cup)
  medal.position.set(0, 1.18, 1.169)
  medal.rotation.x = .112
  // A recessed bronze outline separates the facets from the moving light.
  const relief = star()
  const bronze = m.gold.clone()
  bronze.color.setHex(0x875019)
  ring(medal, bronze, .55, .599, .052, -.022)
  ring(medal, m.gold, .56, .602, .04, .009)
  part(medal, relief, bronze, -.003).scale.set(1.085, 1.085, .88)
  part(medal, relief, m.gold, .025)
  return { cup: pivot, glint: buildGlints(cup) }
}
