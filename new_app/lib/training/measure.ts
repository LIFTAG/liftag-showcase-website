import {
  CanvasTexture, CatmullRomCurve3, DoubleSide, MathUtils, MeshBasicMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, Vector3, type Group,
} from 'three'
import { part } from './workshop'

const tau = Math.PI * 2

// One continuous tailoring tape. The edge rolls in and out of the light,
// with the graduations printed at even distances along the curved cloth.
export function buildMeasure(parent: Group) {
  const count = 192
  const cloth = new PlaneGeometry(1, 1, count, 3)
  const tint = cloth.attributes.position.clone()
  cloth.setAttribute('color', tint)
  const { position, uv } = cloth.attributes
  const strip = document.createElement('canvas')
  strip.width = 3072
  strip.height = 96
  const ctx = strip.getContext('2d')!
  ctx.fillStyle = '#e0ff36'
  ctx.fillRect(0, 0, strip.width, strip.height)
  ctx.fillStyle = '#19200e'
  ctx.textAlign = 'center'
  ctx.font = 'bold 42px "Space Grotesk", sans-serif'
  for (let i = 0; i < 320; i++) {
    const x = (i + .5) * strip.width / 320
    const major = i % 10 === 5
    const h = major ? 31 : i % 5 === 0 ? 23 : 12
    ctx.fillRect(x - 1.5, 0, 3, h)
    if (major) ctx.fillText(String(30 + Math.floor(i / 10)), x, 72)
    ctx.fillRect(x - 1.5, 96 - h * .53, 3, h)
  }
  const map = new CanvasTexture(strip)
  map.wrapS = RepeatWrapping
  map.anisotropy = 4
  map.colorSpace = SRGBColorSpace
  const material = new MeshBasicMaterial({ color: 0xffffff, map, side: DoubleSide, vertexColors: true })
  const tape = part(parent, cloth, material)
  tape.frustumCulled = false
  const knots = [
    [-2.45, -.85, -1.06], [-2.91, .37, -.32], [-2.23, 1.53, -.84], [-.46, 2.39, -1.23],
    [1.48, 1.83, -1.82], [2.92, 1.05, -1.28], [2.75, -.61, -.49],
    [1.42, -1.77, -.87], [.09, -2.19, -.3], [-1.46, -1.81, -1.34],
  ].map(([x, y, z]) => new Vector3(x, y, z))
  const path = new CatmullRomCurve3(knots.map(v => v.clone()), true)
  const curve = Array.from({ length: count + 1 }, () => new Vector3())
  const tangent = new Vector3()
  const across = new Vector3()
  const normal = new Vector3()
  const lamp = new Vector3(-.2, .79, .58).normalize()
  return (time: number, phone: number, load: number) => {
    const unfurl = MathUtils.smoothstep(phone, .5, .95)
    tape.visible = unfurl > .001
    if (!tape.visible) return
    tape.scale.setScalar(unfurl)
    tape.rotation.z = .86 * (1 - unfurl) + load * .63
    const phase = Math.PI + 1.38 * (1 - unfurl)
    for (const [i, v] of knots.entries()) {
      const a = i * tau / knots.length
      const t = a * 2 - time * .87 + 2 * phase
      path.points[i].set(v.x + .136 * Math.sin(t), v.y + .21 * Math.sin(t * 1.5),
        v.z + .32 * Math.cos(t))
    }
    let distance = 0
    for (let i = 0; i <= count; i++) {
      path.getPoint(i / count, curve[i])
      if (i) distance += curve[i].distanceTo(curve[i - 1])
    }
    let length = 0
    for (let i = 0; i <= count; i++) {
      if (i) length += curve[i].distanceTo(curve[i - 1])
      const a = i * tau / count
      const twist = .39 + 1.31 * Math.sin(3 * a + .68 * Math.sin(phase + .89 * time)) + .66 * Math.cos(2 * a - phase)
      tangent.subVectors(curve[(i + 1) % count], curve[(i + count - 1) % count]).normalize()
      across.set(-tangent.y, tangent.x, 0).normalize().applyAxisAngle(tangent, twist)
      normal.crossVectors(tangent, across)
      const key = Math.abs(normal.dot(lamp))
      const light = (.23 + .77 * key * key) * (1 + .105 * curve[i].z)
      const u = length / distance + .011 * time + .18 * Math.sin(phase)
      for (let j = 0; j < 4; j++) {
        const k = i + (count + 1) * j
        const p = j === 0 ? .5 : j === 1 ? .455 : j === 2 ? -.455 : -.5
        const extent = p * .31
        const v = curve[i]
        position.setXYZ(k, v.x + across.x * extent, v.y + across.y * extent, v.z + across.z * extent)
        const c = light + (j === 0 ? .41 : j === 3 ? -.148 : 0)
        tint.setXYZ(k, c, c, c)
        uv.setXY(k, u, .5 + p)
      }
    }
    position.needsUpdate = tint.needsUpdate = uv.needsUpdate = true
  }
}
