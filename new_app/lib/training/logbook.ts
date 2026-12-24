import {
  BoxGeometry, BufferGeometry, Float32BufferAttribute, MeshBasicMaterial, PlaneGeometry, TorusGeometry, type Group,
} from 'three'
import { setHistory } from './setHistory'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

// Six flat, lacquered sides. The sharpener cuts a round cone through them, so
// the paint runs further down the middle of each side than at its corners.
function barrel() {
  const paint: number[] = []
  const cut: number[] = []
  const steps = 8
  const point = (side: number, t: number) => {
    const a = (side + t) * Math.PI / 3
    const r = .1204 / Math.cos((t - .5) * Math.PI / 3)
    return [r * Math.cos(a), r * Math.sin(a), .9 - (r - .1204) * 5.2]
  }
  for (let side = 0; side < 6; side++) {
    for (let i = 0; i < steps; i++) {
      const [ax, ay, az] = point(side, i / steps)
      const [bx, by, bz] = point(side, (i + 1) / steps)
      paint.push(ax, ay, -.865, bx, by, -.865, ax, ay, az, ax, ay, az, bx, by, -.865, bx, by, bz)
      const k = .037 / Math.hypot(ax, ay)
      const l = .037 / Math.hypot(bx, by)
      cut.push(ax, ay, az, bx, by, bz, ax * k, ay * k, 1.17, ax * k, ay * k, 1.17, bx, by, bz, bx * l, by * l, 1.17)
    }
  }
  return [paint, cut].map(vertices => {
    const geo = new BufferGeometry()
    geo.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    geo.computeVertexNormals()
    return geo
  })
}

export function buildPencil(parent: Group, m: Finishes) {
  const pencil = group(parent)
  const wood = m.ivory.clone()
  wood.color.setHex(0xf6c289)
  const tip = group(pencil)
  tip.rotation.x = Math.PI / 2
  const [paint, cut] = barrel()
  part(tip, paint, m.enamel)
  part(tip, cut, wood)
  part(tip, turn([[.037, 1.17], [.009, 1.27], [0, 1.275]], 16), m.graphite)
  part(tip, turn([[.119, -1.04], [.119, -1.236], [.106, -1.258], [0, -1.258]], 40), m.signal)
  ring(tip, m.alloy, 0, .143, .249, -.967)
  for (const z of [-1.055, -1.017, -.918, -.88]) ring(tip, m.alloy, .14, .153, .022, z)
  return pencil
}

// The last entry on the paper log follows the controls on the phone.
// Paint only on a change to the set, keeping the coil and pages in 3D.
export function buildLogbook(parent: Group, m: Finishes) {
  const book = group(parent)
  part(book, new BoxGeometry(1.37, 1.57, .07), m.signal, -.096)
  part(book, new BoxGeometry(1.33, 1.53, .132), m.ivory, -.007)
  const sheet = print(512, () => {})
  const ctx = (sheet.image as HTMLCanvasElement).getContext('2d')!
  part(book, new PlaneGeometry(1.33, 1.53), new MeshBasicMaterial({ map: sheet }), .06)
  repeat(book, new TorusGeometry(.122, .023, 8, 24), m.alloy, 8, (mat, i) => {
    mat.makeRotationY(Math.PI / 2).setPosition((i - 3.5) * .149, .763, -.011)
  })
  let last = ''
  function update(kg?: number, reps?: number) {
    // The fallback still only prints history, so it remains correct for any
    // weight or rep count entered on a device without WebGL.
    const current = kg !== undefined && reps !== undefined
    const sk = document.documentElement.lang === 'sk'
    const previous = sk ? '47,5 × 8' : '47.5 × 8'
    const mass = sk ? String(kg).replace('.', ',') : kg
    const entry = current ? mass + ' × ' + reps : previous
    if (last === entry) return
    last = entry
    const paper = ctx.createLinearGradient(0, -500, 60, 500)
    paper.addColorStop(0, '#ab9a85')
    paper.addColorStop(.14, '#fff7de')
    paper.addColorStop(1, '#fffdf1')
    ctx.fillStyle = paper
    ctx.fillRect(-500, -500, 1000, 1000)
    ctx.fillStyle = '#aaa699'
    for (let i = 0; i < 10; i++) {
      ctx.fillRect(-500, -300 + i * 87, 1000, 3)
      ctx.fillRect(-430 + i * 96, -300, 3, 800)
    }
    ctx.fillStyle = '#202736'
    for (let i = 0; i < 8; i++) {
      ctx.beginPath()
      ctx.arc((i - 3.5) * 112, -424, 27, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.save()
    ctx.rotate(-.048)
    ctx.textAlign = 'center'
    ctx.font = 'bold 161px "Space Grotesk", sans-serif'
    ctx.fillText(current ? previous : '45 × 8', 0, -87)
    ctx.fillStyle = '#dbfc4d'
    ctx.fillRect(-434, -27, 871, 169)
    ctx.fillStyle = '#162742'
    ctx.fillText(entry, 0, 112, 795)
    ctx.strokeStyle = '#ed5b25'
    ctx.lineWidth = 27
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (const [x, y] of setHistory(current ? kg * reps : undefined)) {
      ctx.lineTo(-382 + x * 744, 392 - 194 * y)
    }
    ctx.stroke()
    ctx.restore()
    sheet.needsUpdate = true
  }
  return { book, update }
}
