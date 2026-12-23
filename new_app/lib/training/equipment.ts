import {
  BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, MeshBasicMaterial,
  OctahedronGeometry, Path, PlaneGeometry, Shape, type Group,
} from 'three'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

const tau = Math.PI * 2
export const badgeHeight = .598

// Sweep the mould profile along the six flats and their rounded corners.
// The profile uses distances to the flats, so the two shoulders stay parallel
// to the inset stripe even as they round a corner.
function hex(profile: number[][]) {
  const vertices = []
  const normals = []
  const indices = []
  const steps = 8
  const loop = 6 * (steps + 1)
  for (const [j, [radius, z]] of profile.entries()) {
    const before = profile[Math.max(0, j - 1)]
    const after = profile[Math.min(profile.length - 1, j + 1)]
    const slope = Math.atan2(before[0] - after[0], after[1] - before[1])
    const fillet = .145 * radius
    const center = (radius - fillet) / Math.cos(Math.PI / 6)
    for (let k = 0; k < 6; k++) {
      const a = k * tau / 6
      for (let i = 0; i <= steps; i++) {
        const b = a + (i / steps - .5) * tau / 6
        const n = vertices.length / 3
        vertices.push(center * Math.cos(a) + fillet * Math.cos(b),
          center * Math.sin(a) + fillet * Math.sin(b), z)
        normals.push(Math.cos(b) * Math.cos(slope), Math.sin(b) * Math.cos(slope), Math.sin(slope))
        if (j === 0) continue
        const next = j * loop + (n + 1) % loop
        indices.push(n - loop, next - loop, n, n, next - loop, next)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geo.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  return geo
}

// Die-cut numerals catch the light independently of the textured end face.
function twenty() {
  const two = new Shape()
  two.moveTo(-.64, .135)
  two.bezierCurveTo(-.64, .49, -.09, .49, -.09, .143)
  two.bezierCurveTo(-.09, -.045, -.197, -.094, -.401, -.245)
  two.lineTo(-.082, -.245).lineTo(-.082, -.39).lineTo(-.65, -.39)
  two.lineTo(-.65, -.27).lineTo(-.344, -.012)
  two.bezierCurveTo(-.168, .143, -.299, .241, -.371, .237)
  two.quadraticCurveTo(-.475, .237, -.48, .135)
  two.closePath()
  const zero = new Shape()
  zero.absellipse(.325, 0, .30, .404, 0, tau, false, 0)
  const hole = new Path()
  hole.absellipse(.325, 0, .134, .243, 0, tau, true, 0)
  zero.holes.push(hole)
  return new ExtrudeGeometry([two, zero], {
    depth: .018, bevelSize: .009, bevelThickness: .013, bevelSegments: 3, curveSegments: 24,
  })
}

export function buildWeights(parent: Group, m: Finishes, logo: BufferGeometry) {
  const weight = group(parent)
  part(weight, hex([
    [0, -.735], [.89, -.735], [.92, -.734], [.955, -.717], [1.113, -.56],
    [1.141, -.518], [1.15, -.47], [1.15, .235], [1.148, .253],
    [1.127, .265], [1.12, .269], [1.12, .393], [1.145, .409], [1.15, .427],
    [1.15, .49], [1.143, .536], [1.122, .573], [.984, .711], [.94, .741],
    [.907, .75], [.862, .75], [.833, .742], [.811, .717], [.798, .709],
    [.782, .706], [0, .706],
  ]), m.rubber)
  part(weight, hex([
    [1.119, .263], [1.135, .27], [1.142, .286], [1.142, .373], [1.135, .39], [1.119, .399],
  ]), m.enamel)
  // Recessed socket on the inside, weight and brand on the outside.
  ring(weight, m.recess, 0, .506, .035, -.74)
  ring(weight, m.graphite, .23, .422, .069, -.767)
  ring(weight, m.alloy, .22, .309, .075, -.80)
  part(weight, twenty(), m.ivory, .709).position.y = -.006
  ring(weight, m.recess, 0, .172, .016, .705).position.y = badgeHeight
  const kg = print(256, ctx => {
    ctx.fillStyle = '#e9ece6'
    ctx.font = 'bold 370px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('KG', 0, 130)
  })
  part(weight, new PlaneGeometry(.71, .71), new MeshBasicMaterial({ map: kg, alphaTest: .4 }), .71).position.y = -.588
  const wordmark = print(512, ctx => {
    ctx.fillStyle = '#d1ff04'
    ctx.font = 'italic bold 238px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('LIFTAG', -12, 86)
  })
  const stamp = new MeshBasicMaterial({ map: wordmark, alphaTest: .4 })
  for (const side of [-1, 1]) {
    const flat = group(weight)
    flat.rotation.z = Math.PI / 6 + (side < 0 ? Math.PI : 0)
    const name = part(flat, new PlaneGeometry(.72, 1.21), stamp, -.122)
    name.position.x = 1.152
    name.rotation.y = Math.PI / 2
    if (side < 0) name.rotation.z = Math.PI
  }
  // Only the near badge detaches. Both heads share geometry and materials.
  const far = weight.clone()
  const brand = part(far, logo, m.enamel, .714)
  brand.scale.setScalar(.14)
  brand.position.y = badgeHeight
  parent.add(far)
  return { near: weight, far }
}

export function buildBar(parent: Group, m: Finishes) {
  const shaft = group(parent)
  part(shaft, turn([
    [0, -1.42], [.196, -1.42], [.196, -.99], [.203, -.76],
    [.228, -.31], [.232, 0], [.228, .31], [.203, .76], [.196, .99],
    [.196, 1.42], [0, 1.42],
  ]), m.alloy)
  for (const sign of [-1, 1]) {
    ring(shaft, m.alloy, .17, .24, .12, sign * 1.135)
    ring(shaft, m.recess, .19, .203, .026, sign * .966)
    ring(shaft, m.recess, .19, .203, .017, sign * 1.02)
  }
  const knurl = new OctahedronGeometry(1).scale(.024, .013, .041)
  repeat(shaft, knurl, m.alloy, 36 * 43, (matrix, i) => {
    const row = Math.floor(i / 36)
    const a = (i + .5 * (row % 2)) * tau / 36
    const r = .231 - .033 * Math.sin((row - 21) * .056) ** 2
    matrix.makeRotationZ(a).setPosition(-r * Math.sin(a), r * Math.cos(a), (row - 21) * .038)
  })
  return shaft
}
