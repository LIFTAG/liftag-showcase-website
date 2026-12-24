import {
  BoxGeometry, CircleGeometry, ExtrudeGeometry, MeshBasicMaterial, Shape, type Group,
} from 'three'
import { group, part, print, repeat, ring, turn, type Finishes } from './workshop'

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
  part(lens, new CircleGeometry(.954, 80), new MeshBasicMaterial({ map: dial, alphaTest: .4 }), .438)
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
    ctx.fillStyle = '#89f7ffdd'
    ctx.beginPath()
    ctx.ellipse(-170, -216, 145, 64, -.6, 0, tau)
    ctx.ellipse(86, -228, 35, 38, 0, 0, tau)
    ctx.fill()
  })
  part(lens, new CircleGeometry(.65, 72), new MeshBasicMaterial({ map: glass }), .359)
  const reflection = m.alloy.clone()
  reflection.transparent = true
  reflection.opacity = .24
  reflection.color.setHex(0x9cdbff)
  part(lens, turn([[.64, .387], [.56, .456], [.39, .558], [.19, .613], [0, .625]], 72), reflection)
  return lens
}

// A raised, rubberised play key for the exercise tutorial.
export function buildPlayKey(parent: Group, m: Finishes) {
  const key = group(parent)
  const mark = new Shape()
  mark.moveTo(-.52, -.68).lineTo(-.52, .68)
  mark.quadraticCurveTo(-.52, .96, -.26, .815).lineTo(.86, .157)
  mark.quadraticCurveTo(1.11, 0, .86, -.157).lineTo(-.26, -.815)
  mark.quadraticCurveTo(-.52, -.96, -.52, -.68)
  const shape = new ExtrudeGeometry(mark, {
    depth: .167, bevelThickness: .08, bevelSize: .09, bevelSegments: 6,
  })
  part(key, shape, m.alloy, -.22)
  part(key, shape, m.graphite, -.11).scale.setScalar(1.026)
  part(key, shape, m.enamel, .027)
  return key
}
