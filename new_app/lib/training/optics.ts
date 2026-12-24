import {
  BoxGeometry, CircleGeometry, MeshBasicMaterial, RingGeometry, type Group,
} from 'three'
import { glaze, group, part, print, repeat, ring, turn, type Finishes } from './workshop'

const tau = Math.PI * 2

// The watch rolls over to reveal a camera lens. The front element is
// convex so its reflections travel independently of the recessed iris.
export function buildLens(parent: Group, m: Finishes) {
  const lens = group(parent)
  ring(lens, m.graphite, 0, .93, .69, -.08)
  ring(lens, m.alloy, .79, .91, .126, -.448)
  ring(lens, m.signal, .92, .956, .065, -.293)
  ring(lens, m.alloy, .74, .992, .192, .288)
  ring(lens, m.recess, .62, .956, .137, .363)
  ring(lens, m.alloy, .654, .687, .021, .437)
  repeat(lens, new BoxGeometry(.042, .058, .386), m.rubber, 88, (mat, i) => {
    const a = i * tau / 88
    mat.makeRotationZ(a).setPosition(-.931 * Math.sin(a), .931 * Math.cos(a), -.013)
  })
  const dial = print(512, ctx => {
    for (let i = 0; i < 80; i++) {
      ctx.rotate(tau / 80)
      ctx.fillStyle = i === 79 ? '#ff5726' : '#f6f5ea'
      if (i % 5 === 4) ctx.fillRect(-6, -473, 12, 56)
      else ctx.fillRect(-3, -470, 6, 25)
    }
  })
  part(lens, new CircleGeometry(.954, 80), new MeshBasicMaterial({ map: dial, transparent: true, depthWrite: false }), .438)
  const glass = print(512, ctx => {
    const coating = ctx.createRadialGradient(0, 0, 0, 0, 0, 500)
    for (const [i, color] of ['#031422', '#09101d', '#13214c', '#306aaa', '#172344', '#252448', '#458cc7', '#0d0f17'].entries()) {
      coating.addColorStop(i / 7, color)
    }
    ctx.fillStyle = coating
    ctx.fillRect(-500, -500, 1000, 1000)
    for (let i = 0; i < 9; i++) {
      ctx.rotate(tau / 9)
      ctx.fillStyle = '#090d21a6'
      ctx.beginPath()
      ctx.moveTo(-63, -160)
      ctx.lineTo(390, -160)
      ctx.lineTo(177, -305)
      ctx.fill()
    }
    ctx.fillStyle = '#040910'
    ctx.beginPath()
    ctx.arc(0, 0, 170, 0, tau)
    ctx.fill()
    // The softbox wraps around the upper rim of the glass. Its second, amber
    // image comes off the rear element, upside down and much dimmer.
    for (const [angle, radius, width, near, far] of [
      [-2.25, 322, 118, '#e4fbffd9', '#6fc8ff1f'], [.89, 292, 62, '#ffc48a80', '#ff8d5a0a'],
    ] as const) {
      ctx.save()
      ctx.rotate(angle)
      const softbox = ctx.createLinearGradient(radius + width / 2, 0, radius - width / 2, 0)
      softbox.addColorStop(0, near)
      softbox.addColorStop(1, far)
      ctx.strokeStyle = softbox
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.arc(0, 0, radius, -.5, .5)
      ctx.stroke()
      ctx.restore()
    }
  })
  part(lens, new CircleGeometry(.65, 72), new MeshBasicMaterial({ map: glass }), .359)
  const reflection = glaze(m.graphite, .34)
  reflection.color.setHex(0xa9dcff)
  part(lens, turn([[.64, .387], [.56, .456], [.39, .558], [.19, .613], [0, .625]], 72), reflection)
  return lens
}

// A round NFC inlay. The copper turns run to the two contact pads
// at six o'clock, with the silicon die bridging the ends of the loop.
export function buildNfc(parent: Group, m: Finishes) {
  const tag = group(parent)
  ring(tag, m.ivory, 0, 1, .104, 0)
  ring(tag, m.alloy, .977, 1.004, .026, -.018)
  const copper = m.gold.clone()
  copper.color.setHex(0xdc9478)
  // Emboss all five turns in one piece. Each has a rounded crown, so the
  // light runs around the coil as the tag tips.
  part(tag, turn(Array.from({ length: 5 }, (_, i) => {
    const r = .674 + .057 * i
    return [[r, .045], [r + .009, .064], [r + .028, .064], [r + .037, .045]]
  }).flat()), copper)
  for (const sign of [-1, 1]) {
    part(tag, new BoxGeometry(.205, .293, .021), copper, .07).position.setX(sign * .139).setY(-.74)
    part(tag, new BoxGeometry(.123, .146, .025), m.gold, .086).position.setX(sign * .149).setY(-.743)
  }
  part(tag, new BoxGeometry(.234, .218, .075), m.graphite, .112).position.y = -.743
  const label = print(384, ctx => {
    ctx.fillStyle = ctx.strokeStyle = '#131e2e'
    ctx.lineWidth = 48
    ctx.lineCap = 'round'
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.arc(0, 65, 95 + i * 87, -Math.PI * .72, -Math.PI * .28)
      ctx.stroke()
    }
    ctx.font = 'bold 249px "Space Grotesk", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('NFC', 0, 224)
  })
  part(tag, new CircleGeometry(.68, 64), new MeshBasicMaterial({ map: label, transparent: true, depthWrite: false }), .061)

  const pulses = Array.from({ length: 3 }, () => part(tag, new RingGeometry(.988, 1, 96),
    new MeshBasicMaterial({ color: 0x8fffee, transparent: true, depthWrite: false }), -.07))
  return {
    tag,
    transmit(time: number) {
      for (const [i, pulse] of pulses.entries()) {
        const t = (time * .62 + i / pulses.length) % 1
        pulse.scale.setScalar(1.05 + t * 1.1)
        pulse.material.opacity = .78 * (1 - t) ** 2
      }
    },
  }
}
