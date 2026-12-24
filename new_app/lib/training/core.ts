import {
  BoxGeometry, BufferGeometry, CanvasTexture, Float32BufferAttribute, MathUtils, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace,
  type Group,
} from 'three'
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
  const tag = surface(1.63, 1.72, .339)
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

// Signature, standard size. Exported with the dashboard's renderQrStickerSvg
// and renderQrStickerPngBlob, substituting https://liftag.fit/get for the
// machine deep link. Die-cut the print along its 9% corner radius.
function buildSticker(body: Group, image: HTMLImageElement) {
  const paper = document.createElement('canvas')
  paper.width = image.naturalWidth
  paper.height = image.naturalHeight
  const ctx = paper.getContext('2d')!
  ctx.beginPath()
  ctx.roundRect(0, 0, paper.width, paper.height, paper.width * .09 + 1)
  ctx.clip()
  ctx.drawImage(image, 0, 0)
  const map = new CanvasTexture(paper)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4

  // Keep the original UVs on each tile as the printed face peels up into
  // the phone. Six independent vertices per tile let the seams open up.
  const width = 3.125
  const height = width * paper.height / paper.width
  const columns = 21
  const rows = 22
  const grid = new PlaneGeometry(width, height, columns, rows).toNonIndexed()
  const sticker = part(body, grid, new MeshBasicMaterial({ map, alphaTest: .48 }), .134)
  const vertices = grid.attributes.position
  const flat = vertices.array.slice()
  const cells = Array.from({ length: columns * rows }, (_, i) => {
    const x = i % columns
    const y = Math.floor(i / columns)
    return {
      center: width * ((x + .5) / columns - .5),
      lag: .23 * y / rows + .078 * Math.sin(x * 13 + y * 7),
    }
  })
  let previous = 1
  return (face: number, phone: number) => {
    if (face === previous && (face === 0 || face === 1)) return
    previous = face
    sticker.visible = face > .035
    if (!sticker.visible) return
    if (face === 1) vertices.array.set(flat)
    else {
      for (let i = 0; i < cells.length; i++) {
        const { center, lag } = cells[i]
        const t = MathUtils.smoothstep(face - lag, .11, .68)
        const wave = Math.sin(Math.PI * t)
        const angle = center * 2.34 + 1.1 * (1 - t)
        const dx = wave * Math.cos(angle) * .69
        const dy = (1 - t) * (phone > 0 ? 1.86 : 0) + wave * Math.sin(angle) * .46
        for (let j = i * 6; j < (i + 1) * 6; j++) {
          vertices.setXYZ(j, flat[j * 3] * t + dx, flat[j * 3 + 1] * t + dy, wave * (.64 + lag))
        }
      }
    }
    vertices.needsUpdate = true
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

export function buildCore(parent: Group, m: Finishes, image: HTMLImageElement) {
  const body = group(parent)
  const panels = [
    part(body, housing(0, .17), m.alloy),
    part(body, housing(.012, .04), m.graphite, .082),
    part(body, housing(.043, .027), m.enamel, .104),
    part(body, housing(.062, .027), m.recess, .115),
  ]
  const power = part(body, new BoxGeometry(.06, .48, .084), m.alloy)
  power.position.set(1.275, .82, 0)
  const sticker = buildSticker(body, image)
  const badge = confirmation(body, m)
  const frame = group(body)
  const corner = new BoxGeometry(.41, .042, .045)
  repeat(frame, corner, m.enamel, 8, (mat, i) => {
    const a = Math.PI / 2 * Math.floor(i / 2)
    const x = i % 2 ? 1.55 : 1.74
    const y = i % 2 ? 1.74 : 1.55
    mat.makeRotationZ(a + (i % 2 ? 0 : Math.PI / 2))
    mat.setPosition(x * Math.cos(a) - y * Math.sin(a), 1.055 * (x * Math.sin(a) + y * Math.cos(a)), .218)
  })
  const laser = group(body)
  part(laser, new BoxGeometry(2.84, .016, .027), new MeshBasicMaterial({ color: 0xe9ff8c, transparent: true, opacity: .48, depthWrite: false }), .36)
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
  part(laser, new PlaneGeometry(3.1, .32),
    new MeshBasicMaterial({ map: flare, transparent: true, opacity: .76, depthWrite: false }), .365)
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
      sticker(face, phone)
      const checkSize = Math.sin(Math.PI * Math.min(1, podium * 2.5)) * (phone > 0 ? 1 : 0)
      badge.visible = checkSize > .03
      badge.scale.setScalar(checkSize)
      badge.position.set(0, .6 * podium, .14 + checkSize * .28)
      const lock = MathUtils.smoothstep(scan, .65, .96)
      frame.visible = laser.visible = lock > .001
      frame.scale.setScalar(lock)
      laser.scale.setScalar(lock)
      laser.position.y = Math.cos(time * 2.15) * 1.25
      frame.position.z = .12 * Math.cos(time * 2.15)
    },
  }
}
