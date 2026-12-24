import {
  BoxGeometry, BufferGeometry, Float32BufferAttribute, InstancedMesh, MathUtils, Matrix4, MeshBasicMaterial, PlaneGeometry,
  type Group,
} from 'three'
import { encode } from 'uqr'
import { group, part, print, repeat, ring, type Finishes } from './workshop'

// Corresponding points on the machine tag, a phone
// and the plinth. The identical topology lets the GPU interpolate the entire
// bevel while keeping the normals continuous in both directions.
function housing(inset: number, depth: number) {
  function surface(w: number, h: number, radius: number) {
    const positions = []
    const normals = []
    const indices = []
    const bevel = depth * .23
    const half = depth / 2
    const count = 100
    const profile = [
      [radius * .99, -half, -90], [inset + bevel, -half, -90],
      [inset + .293 * bevel, -half + .293 * bevel, -45], [inset, bevel - half, 0],
      [inset, half - bevel, 0], [inset + .293 * bevel, half - .293 * bevel, 45],
      [inset + bevel, half, 90], [radius * .99, half, 90],
    ]
    for (const [k, [offset, z, angle]] of profile.entries()) {
      const tilt = angle * Math.PI / 180
      for (let i = 0; i < count; i++) {
        const a = (Math.floor(i / 25) + (i % 25) / 24) * Math.PI / 2
        const x = i < 25 || i >= 75 ? 1 : -1
        const y = i < 50 ? 1 : -1
        positions.push(x * (w - radius) + Math.cos(a) * (radius - offset),
          y * (h - radius) + Math.sin(a) * (radius - offset), z)
        normals.push(Math.cos(a) * Math.cos(tilt), Math.sin(a) * Math.cos(tilt), Math.sin(tilt))
        if (k === 0) continue
        const j = i + count * k
        const next = count * k + (i + 1) % count
        indices.push(j - count, next - count, j, j, next - count, next)
      }
    }
    const last = count * (profile.length - 1)
    for (let i = 1; i < count - 1; i++) indices.push(0, i + 1, i, last, last + i, last + i + 1)
    return {
      position: new Float32BufferAttribute(positions, 3),
      normal: new Float32BufferAttribute(normals, 3),
      indices,
    }
  }
  const tag = surface(1.63, 1.8, .36)
  const phone = surface(1.278, 2.58, .425)
  const base = surface(1.035, .804, .115)
  const geo = new BufferGeometry()
  geo.setIndex(tag.indices)
  for (const name of ['position', 'normal'] as const) {
    geo.setAttribute(name, tag[name])
    geo.morphAttributes[name] = [phone[name], base[name]]
  }
  return geo
}

// The negative space of the QR is made from separate ceramic tiles. They
// settle in rows, then fly up into the top of the logger as the glass grows.
function buildCode(body: Group) {
  const { data, size } = encode('https://liftag.fit/get', { border: 3, ecc: 'M' })
  const pitch = 2.48 / size
  const cells = data.flatMap((row, y) => row.flatMap((black, x) => black ? [] : [{
    x: (x - (size - 1) / 2) * pitch,
    y: ((size - 1) / 2 - y) * pitch - .13,
    lag: .23 * y / size + .085 * Math.sin(x * 13 + y * 7),
  }]))
  const tiles = new InstancedMesh(new BoxGeometry(1, 1, .014), new MeshBasicMaterial({ color: 0xf0f2e7 }), cells.length)
  tiles.frustumCulled = false
  body.add(tiles)
  const matrix = new Matrix4()
  let previous = -1
  return (scan: number, phone: number) => {
    if (scan === previous && (scan === 0 || scan === 1)) return
    previous = scan
    tiles.visible = scan > .05
    if (!tiles.visible) return
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i]
      const t = MathUtils.smoothstep(scan - cell.lag, .115, .68)
      const wave = Math.sin(Math.PI * t)
      const angle = cell.x * 2.34 + 1.1 * (1 - t)
      const w = (pitch + .001) * t
      matrix.makeScale(w, w, t)
      matrix.setPosition(
        cell.x * t + wave * Math.cos(angle) * .69,
        cell.y * t + (1 - t) * (phone > 0 ? 1.86 : 0) + wave * Math.sin(angle) * .46,
        .15 + wave * (.64 + cell.lag),
      )
      tiles.setMatrixAt(i, matrix)
    }
    tiles.instanceMatrix.needsUpdate = true
  }
}

function confirmation(body: Group, m: Finishes) {
  const badge = group(body)
  ring(badge, m.enamel, .71, .8, .088, 0)
  const short = part(badge, new BoxGeometry(.375, .116, .085), m.enamel)
  short.position.set(-.237, -.083, 0)
  short.rotation.z = -.785
  const long = part(badge, new BoxGeometry(.797, .116, .085), m.enamel)
  long.position.set(.13, .036, 0)
  long.rotation.z = .785
  return badge
}

export function buildCore(parent: Group, m: Finishes) {
  const body = group(parent)
  const panels = [
    part(body, housing(0, .17), m.alloy),
    part(body, housing(.012, .04), m.graphite, .082),
    part(body, housing(.043, .027), m.enamel, .104),
    part(body, housing(.062, .027), m.recess, .115),
  ]
  const power = part(body, new BoxGeometry(.06, .48, .084), m.alloy)
  power.position.set(1.275, .82, 0)
  const tag = group(body)
  const code = buildCode(body)
  const badge = confirmation(body, m)
  const label = print(512, ctx => {
    ctx.fillStyle = '#d1ff04'
    ctx.font = 'bold 232px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('LIFTAG', 0, 80)
  })
  part(tag, new PlaneGeometry(1.29, 1.29), new MeshBasicMaterial({ map: label, alphaTest: .4 }), .14).position.y = 1.35
  for (const sign of [-1, 1]) {
    const bolt = group(tag)
    bolt.position.set(sign * 1.295, 1.418, .134)
    ring(bolt, m.alloy, 0, .079, .032, 0)
    part(bolt, new BoxGeometry(.1, .018, .008), m.recess, .016).rotation.z = sign * .72
  }
  const frame = group(body)
  const corner = new BoxGeometry(.41, .042, .045)
  repeat(frame, corner, m.enamel, 8, (mat, i) => {
    const a = Math.PI / 2 * Math.floor(i / 2)
    const x = i % 2 ? 1.55 : 1.74
    const y = i % 2 ? 1.74 : 1.55
    mat.makeRotationZ(a + (i % 2 ? 0 : Math.PI / 2))
    mat.setPosition(x * Math.cos(a) - y * Math.sin(a), 1.105 * (x * Math.sin(a) + y * Math.cos(a)), .218)
  })
  const laser = group(body)
  part(laser, new BoxGeometry(2.84, .016, .027), new MeshBasicMaterial({ color: 0xe9ff8c }), .36)
  const flare = print(128, ctx => {
    const gradient = ctx.createLinearGradient(0, -500, 0, 500)
    gradient.addColorStop(0, 'rgba(190,255,0,0)')
    gradient.addColorStop(.48, 'rgba(190,255,0,.4)')
    gradient.addColorStop(.5, 'rgba(233,255,135,1)')
    gradient.addColorStop(.52, 'rgba(190,255,0,.4)')
    gradient.addColorStop(1, 'rgba(190,255,0,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(-500, -500, 1000, 1000)
  })
  part(laser, new PlaneGeometry(3.1, .41),
    new MeshBasicMaterial({ map: flare, transparent: true, depthWrite: false }), .365)
  return {
    body,
    deform(scan: number, phone: number, podium: number, time: number) {
      // On the return to Lift, let the cup retract before the QR tiles
      // start assembling on the surface of its base.
      const face = phone > 0 ? scan : 1 - MathUtils.smoothstep(podium, .025, .48)
      for (const mesh of panels) {
        const shape = mesh.morphTargetInfluences!
        shape[0] = phone
        shape[1] = podium
      }
      power.visible = phone > .8
      power.scale.setScalar(Math.max(0, phone * 5 - 4))
      code(face, phone)
      const checkSize = Math.sin(Math.PI * Math.min(1, podium * 2.5)) * (phone > 0 ? 1 : 0)
      badge.visible = checkSize > .03
      badge.scale.setScalar(checkSize)
      badge.position.set(0, .6 * podium, .14 + checkSize * .28)
      tag.visible = face > .5
      const scale = MathUtils.smoothstep(face, .5, 1)
      tag.scale.set(scale, scale, 1)
      const lock = MathUtils.smoothstep(scan, .65, .96)
      frame.visible = laser.visible = lock > .001
      frame.scale.setScalar(lock)
      laser.scale.setScalar(lock)
      laser.position.y = Math.sin(time * 2.15) * 1.45
      frame.position.z = .12 * Math.cos(time * 2.15)
    },
  }
}
