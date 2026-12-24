import {
  CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, MathUtils, MeshBasicMaterial, OctahedronGeometry, Path, PlaneGeometry, Shape,
  type Group,
} from 'three'
import { LOGO_MARK_PATH, LOGO_VIEWBOX, MARK_CENTER_X, MARK_CENTER_Y } from '../../utils/brand/logoEntry'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

const tau = Math.PI * 2

// Each row pairs the radius and depth of one point on the mould in its
// two states. Sweep both profiles on the same axis so even the shoulder,
// rolled lip and steel sleeve change shape continuously as the heads part.
// An optional last value is the light left in that corner of the mould.
function profile(rows: [number, number, number, number, number?][]) {
  const head = turn(rows.map(([r, z]) => [r, z]))
  const plate = turn(rows.map(([, , r, z]) => [r, z]))
  head.morphAttributes.position = [plate.attributes.position]
  head.morphAttributes.normal = [plate.attributes.normal]
  const { count } = head.attributes.position
  head.setAttribute('color', new Float32BufferAttribute(
    Array.from({ length: count * 3 }, (_, i) => rows[Math.floor(i / 3) % rows.length][4] ?? 1), 3))
  return head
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
    depth: .018, bevelSize: .015, bevelThickness: .022, bevelSegments: 3, curveSegments: 24,
  })
}

// Both ends are complete, even when the axle turns past the camera.
export function buildWeights(parent: Group, m: Finishes) {
  const shell = profile([
    [.28, -.731, .28, -.141, .3], [.49, -.731, .4, -.141, .3],
    [.53, -.71, .47, -.11, .38], [.71, -.71, .8, -.11, .94], [.9, -.71, 1.22, -.11, .66],
    [.945, -.737, 1.28, -.153], [1.035, -.737, 1.31, -.195],
    [1.09, -.721, 1.34, -.21], [1.17, -.64, 1.49, -.21],
    [1.213, -.562, 1.54, -.184], [1.22, -.48, 1.566, -.141],
    [1.22, -.355, 1.57, -.103], [1.211, -.343, 1.569, -.096, .5],
    [1.211, -.318, 1.569, -.084, .5], [1.22, -.307, 1.57, -.077],
    [1.22, .265, 1.57, -.044], [1.215, .28, 1.562, -.037],
    [1.203, .292, 1.556, -.032], [1.203, .40, 1.556, .034],
    [1.215, .412, 1.562, .04], [1.22, .43, 1.57, .047],
    [1.22, .505, 1.57, .102], [1.204, .573, 1.566, .141],
    [1.168, .63, 1.54, .184], [1.095, .71, 1.49, .21],
    [1.043, .74, 1.34, .21], [.96, .74, 1.31, .195],
    [.917, .722, 1.28, .153, .9], [.89, .688, 1.22, .11, .58],
    [.86, .681, 1.17, .11, .72], [.68, .681, .83, .11], [.49, .681, .47, .11, .5],
    [.46, .694, .4, .141, .4], [.28, .694, .28, .141, .4], [.28, -.731, .28, -.141, .3],
  ])
  const band = profile([
    [1.2, .287, 1.553, -.036], [1.215, .302, 1.569, -.029],
    [1.215, .391, 1.569, .029], [1.2, .406, 1.553, .036],
  ])
  const sleeve = profile([
    [.189, -.807, .209, -.143], [.206, -.825, .221, -.157],
    [.274, -.825, .291, -.157], [.314, -.797, .307, -.146],
    [.324, -.773, .31, -.13], [.324, .667, .31, .13],
    [.362, .687, .307, .146], [.362, .713, .291, .157],
    [.33, .735, .221, .157], [.206, .735, .209, .143], [.189, .715, .209, .125],
    [.189, -.807, .209, -.143],
  ])
  // The mould darkens towards the hub and inside each groove, which seats the
  // steel in the rubber without a shadow pass.
  const moulded = m.rubber.clone()
  moulded.onBeforeCompile = m.rubber.onBeforeCompile
  moulded.vertexColors = true
  const flute = new CylinderGeometry(.021, .021, .373, 8).rotateX(Math.PI / 2)
  const digits = twenty()
  const units = new PlaneGeometry(1.15, 1.15)
  const kg = new MeshBasicMaterial({ transparent: true, depthWrite: false, map: print(384, ctx => {
    ctx.fillStyle = '#e9ece6'
    ctx.font = 'bold 223px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('KG', 0, -4)
    ctx.fillStyle = '#dbf95a'
    ctx.font = 'bold 143px "Space Grotesk", sans-serif'
    ctx.fillText('LIFTAG', 0, 153)
  }) })

  // The octagonal insert sits inside the round shoulder. Both ends
  // share one die and the same print of the LIFTAG lockup.
  const die = new Shape()
  die.moveTo(-.71, -.29).lineTo(-.71, .29)
  die.lineTo(-.29, .71).lineTo(.29, .71).lineTo(.71, .29)
  die.lineTo(.71, -.29).lineTo(.29, -.71).lineTo(-.29, -.71).closePath()
  const insert = new ExtrudeGeometry(die, {
    depth: .042, bevelSize: .034, bevelThickness: .022, bevelSegments: 4,
  })
  const badge = new PlaneGeometry(1.5, 1.5)
  const ink = new MeshBasicMaterial({ transparent: true, depthWrite: false, map: print(512, ctx => {
    ctx.fillStyle = '#eceee8'
    ctx.save()
    ctx.translate(-192, -314)
    ctx.scale(154 / LOGO_VIEWBOX, 154 / LOGO_VIEWBOX)
    ctx.translate(-MARK_CENTER_X, -MARK_CENTER_Y)
    ctx.fill(new Path2D(LOGO_MARK_PATH))
    ctx.restore()
    ctx.textAlign = 'center'
    ctx.font = 'italic bold 109px "Space Grotesk", sans-serif'
    ctx.fillText('LIFTAG', 86, -275, 368)
    ctx.fillStyle = '#d1ff04'
    for (const x of [-216, 118]) ctx.fillRect(x, 332, 98, 18)
    ctx.font = 'bold 142px "Space Grotesk", sans-serif'
    ctx.fillText('KG', 0, 390)
  }) })

  function head(side: 1 | -1) {
    const body = group(parent)
    const surfaces = [
      part(body, shell, moulded),
      part(body, band, m.enamel),
      part(body, sleeve, m.alloy),
    ]
    // Mirror just the metal and rubber so the inlaid stripe faces out
    // on both ends but the two plate markings remain readable.
    for (const mesh of surfaces) mesh.scale.z = side
    // A pressure-fit end cap sinks through the sleeve as it opens. The
    // fluted shoulder compresses into the thin lip of the weight plate.
    const cap = group(body)
    cap.rotation.y = side > 0 ? 0 : Math.PI
    ring(cap, m.recess, 0, .897, .075, 0)
    part(cap, insert, m.graphite, .043)
    part(cap, insert, m.rubber, .05).scale.set(.944, .944, 1)
    part(cap, badge, ink, .118)
    part(cap, digits, m.ivory, .125).scale.set(.818, .784, .8)
    const ribs = repeat(body, flute, m.rubber, 104, (matrix, i) => {
      const a = i * tau / 104
      matrix.makeRotationZ(a).setPosition(-1.218 * Math.sin(a), 1.218 * Math.cos(a), -.056 * side)
    })
    const trim = ring(body, m.alloy, 1.194, 1.236, .031, 0)
    const stamp = group(body)
    const value = part(stamp, digits, m.ivory)
    const unit = part(stamp, units, kg)
    value.position.y = .79
    unit.position.y = -.77
    return {
      body,
      deform(amount: number, podium: number) {
        for (const mesh of surfaces) mesh.morphTargetInfluences![0] = amount
        const closed = 1 - MathUtils.smoothstep(amount, 0, .66)
        cap.visible = ribs.visible = trim.visible = closed > .001
        cap.position.z = side * (.716 - .57 * amount)
        cap.scale.setScalar(closed)
        ribs.scale.set(1 + .288 * amount, 1 + .288 * amount, closed)
        trim.position.z = side * (.214 - .265 * amount)
        trim.scale.set(1 + .285 * amount, 1 + .285 * amount, closed)
        const embossed = MathUtils.smoothstep(amount, .56, .96) * (1 - MathUtils.smoothstep(podium, .55, .91))
        stamp.visible = embossed > .001
        stamp.position.z = MathUtils.lerp(side > 0 ? .681 : .71, .11, amount) + .005
        value.scale.setScalar(.68 * embossed)
        unit.scale.setScalar(1.44 * embossed)
      },
    }
  }

  const near = head(1)
  const far = head(-1)
  return {
    near: near.body, far: far.body,
    deform(lift: number, podium: number) {
      const amount = MathUtils.smoothstep(1 - lift, .045, .78)
      near.deform(amount, podium)
      far.deform(amount, podium)
    },
  }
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

// Small change plates, with a polished insert and the mass printed twice so
// the number is legible as the plates turn over.
export function changePlate(parent: Group, m: Finishes, mass: string, rubber: Finishes['signal']) {
  const plate = group(parent)
  part(plate, turn([
    [.28, -.106], [.36, -.106], [.4, -.087], [.79, -.087], [.85, -.133],
    [.95, -.133], [1, -.081], [1, .081], [.95, .133], [.85, .133],
    [.79, .087], [.4, .087], [.36, .106], [.28, .106],
  ], 64), rubber)
  ring(plate, m.alloy, .22, .304, .226, 0)
  const map = print(256, ctx => {
    ctx.fillStyle = rubber === m.signal ? '#fffbe6' : '#12171d'
    ctx.textAlign = 'center'
    ctx.font = 'bold 180px "Space Grotesk", sans-serif'
    ctx.fillText(mass, 0, -235, 445)
    ctx.fillText('KG', 0, 360)
    for (const sign of [-1, 1]) ctx.fillRect(sign * 298 - 49, -10, 98, 20)
  })
  const ink = new MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  const stamp = new PlaneGeometry(2, 2)
  part(plate, stamp, ink, .094)
  part(plate, stamp, ink, -.094).rotation.y = Math.PI
  return plate
}
