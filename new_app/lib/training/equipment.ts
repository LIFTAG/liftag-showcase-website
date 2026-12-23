import {
  BoxGeometry, CatmullRomCurve3, CircleGeometry, CylinderGeometry, MeshBasicMaterial,
  OctahedronGeometry, TubeGeometry, Vector3, type BufferGeometry, type Group,
} from 'three'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

const tau = Math.PI * 2

function lettering() {
  const map = print(1024, ctx => {
    ctx.fillStyle = '#edeff2'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold 125px "Space Grotesk", sans-serif'
    Array.from('LIFTAG').forEach((letter, i) => {
      ctx.save()
      ctx.rotate((i - 2.5) * .277)
      ctx.fillText(letter, 0, -361)
      ctx.restore()
    })
    ctx.font = 'bold 138px "Space Grotesk", sans-serif'
    ctx.fillText('20', 0, 340)
    ctx.font = 'bold 43px "Space Grotesk", sans-serif'
    ctx.fillStyle = '#cfff00'
    ctx.fillText('K G', 0, 423)
    for (let i = 0; i < 120; i++) {
      ctx.rotate(tau / 120)
      ctx.fillStyle = i % 5 ? '#70767d' : '#dfff24'
      ctx.fillRect(-2, -481, 4, i % 5 ? 10 : 22)
      if (Math.abs(Math.cos((i + 1) * tau / 120)) < .23 && i % 2 === 1) {
        ctx.fillStyle = '#cdff00'
        ctx.fillRect(-7, -389, 14, 62)
      }
    }
  })
  return new MeshBasicMaterial({ map, alphaTest: .35 })
}

export function buildWeight(parent: Group, m: Finishes) {
  const weight = group(parent)
  // Recessed back flange, hi-vis bumper, ribbed outer tyre and front bezel.
  part(weight, turn([
    [.18, -.48], [.64, -.48], [.68, -.46], [1.18, -.46], [1.25, -.44],
    [1.30, -.40], [1.32, -.36], [1.32, -.24], [1.29, -.21],
    [1.28, .23], [1.31, .26], [1.31, .33], [1.30, .36], [1.26, .40],
    [1.23, .42], [1.175, .42], [1.16, .40], [1.16, .365], [1.12, .35],
    [.505, .35], [.48, .33], [.45, .31], [.18, .31], [.18, -.48],
  ]), m.rubber)
  ring(weight, m.alloy, .24, .45, .065, -.48)
  ring(weight, m.recess, .45, 1.16, .034, -.466)
  ring(weight, m.lime, 1.14, 1.19, .035, -.46)
  ring(weight, m.graphite, 1.19, 1.337, .21, -.125)
  ring(weight, m.lime, 1.24, 1.337, .226, .108)
  ring(weight, m.recess, 1.225, 1.32, .03, .239)
  ring(weight, m.lime, 1.145, 1.167, .018, .403)
  ring(weight, m.alloy, .536, .575, .05, .364)
  ring(weight, m.recess, .465, .54, .08, .364)
  ring(weight, m.graphite, .3, .46, .03, .346)
  ring(weight, m.recess, .65, .657, .007, .352)
  repeat(weight, new BoxGeometry(.031, .019, .123), m.rubber, 128, (matrix, i) => {
    const a = i * tau / 128
    matrix.makeRotationZ(a).setPosition(-1.334 * Math.sin(a), 1.334 * Math.cos(a), -.128)
  })
  const bolts = (radius: number, z: number, inner: boolean) => {
    const geo = new CylinderGeometry(radius, radius, .022, inner ? 6 : 24)
    geo.rotateX(Math.PI / 2)
    repeat(weight, geo, inner ? m.recess : m.alloy, 4, (matrix, i) => {
      const a = (i % 2 ? -1 : 1) * 1.01 + (i > 1 ? Math.PI : 0)
      matrix.makeRotationZ(a).setPosition(.826 * Math.sin(a), .826 * Math.cos(a), z)
    })
  }
  bolts(.062, .37, false)
  bolts(.036, .382, true)
  part(weight, new CircleGeometry(1.14, 112), lettering(), .356)
  return weight
}

export function buildBar(parent: Group, m: Finishes) {
  const shaft = group(parent)
  ring(shaft, m.alloy, 0, .185, 2.86, 0)
  for (const sign of [-1, 1]) {
    ring(shaft, m.graphite, .17, .261, .24, sign * 1.13)
    ring(shaft, m.enamel, .225, .267, .043, sign * 1.085)
    ring(shaft, m.alloy, .18, .314, .1, sign * 1.235)
    for (let i = 0; i < 3; i++) ring(shaft, m.recess, .17, .189, .012, sign * (.82 + .04 * i))
  }
  const knurl = new OctahedronGeometry(1).scale(.023, .017, .032)
  repeat(shaft, knurl, m.alloy, 48 * 43, (matrix, i) => {
    const row = Math.floor(i / 48)
    const a = (i + .5 * (row % 2)) * tau / 48
    matrix.makeRotationZ(a).setPosition(-.183 * Math.sin(a), .183 * Math.cos(a), (row - 21) * .036)
  })
  return shaft
}

export function buildCup(parent: Group, m: Finishes, logo: BufferGeometry) {
  const cup = group(parent)
  const stem = group(cup)
  stem.rotation.x = -Math.PI / 2
  part(stem, turn([
    [0, -1.08], [.25, -1.08], [.29, -.95], [.33, -.77],
    [.38, -.66], [.44, -.62], [.44, -.59], [.28, -.55], [0, -.5],
  ]), m.gold)
  const bowl = group(cup)
  bowl.rotation.x = -Math.PI / 2
  part(bowl, turn([
    [0, -.49], [.33, -.49], [.36, -.41], [.5, -.36], [.59, -.29], [.74, -.2],
    [.88, -.07], [.99, .09], [1.07, .28], [1.14, .52], [1.2, .88],
    [1.24, 1.25], [1.28, 1.46], [1.31, 1.55], [1.31, 1.585],
    [1.26, 1.585], [1.22, 1.48], [1.13, .94], [1, .4], [.74, 0], [0, -.2],
  ]), m.gold)
  ring(bowl, m.gold, 1.22, 1.354, .115, 1.58)
  ring(bowl, m.graphite, 1.21, 1.282, .065, 1.36)
  ring(bowl, m.gold, .29, .46, .1, -.45)
  ring(bowl, m.enamel, .29, .365, .081, -.55)
  for (const sign of [-1, 1]) {
    const handle = new CatmullRomCurve3([
      [1.19, 1.13], [1.48, 1.24], [1.88, 1.37], [2.03, 1.16],
      [1.96, .81], [1.69, .42], [1.24, .088], [.79, -.09],
    ].map(([x, y]) => new Vector3(x * sign, y, 0)))
    part(cup, new TubeGeometry(handle, 42, .092, 12), m.gold)
  }
  const badge = group(cup)
  badge.position.set(0, .695, 1.156)
  badge.rotation.x = .18
  ring(badge, m.gold, 0, .662, .115, 0)
  ring(badge, m.graphite, 0, .61, .095, .036)
  part(badge, logo, m.enamel, .084).scale.setScalar(.485)
  return cup
}
