import {
  BoxGeometry, CircleGeometry, MeshBasicMaterial, TorusGeometry, type Group,
} from 'three'
import { glaze, group, part, print, repeat, ring, turn, type Finishes } from './workshop'

const tau = Math.PI * 2

// A mechanical rest timer. Pad-print the fine graduations and keep the
// buttons, raised rim, winding stem and sweeping hand in the scene.
export function buildWatch(parent: Group, m: Finishes) {
  const watch = group(parent)
  part(watch, turn([
    [0, -.19], [.85, -.19], [.97, -.14], [1, -.06], [1, .08],
    [.985, .11], [.986, .14], [.932, .197], [.89, .197], [.86, .14], [0, .14],
  ], 80), m.alloy)
  ring(watch, m.graphite, .849, .897, .046, .165)
  ring(watch, m.recess, .864, 1.003, .079, -.026)
  const dial = print(512, ctx => {
    const paper = ctx.createRadialGradient(0, 30, 180, 0, 30, 538)
    paper.addColorStop(0, '#fffdf0')
    paper.addColorStop(.8, '#e8e7d9')
    paper.addColorStop(1, '#746d60')
    ctx.fillStyle = paper
    ctx.fillRect(-500, -500, 1000, 1000)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 0; i < 60; i++) {
      const a = i * tau / 60
      ctx.fillStyle = i < 15 ? '#f4531c' : '#101820'
      ctx.save()
      ctx.rotate(a)
      if (i % 5 === 0) ctx.fillRect(-11, -469, 22, 72)
      else ctx.fillRect(-5, -469, 10, 36)
      ctx.restore()
      if (i % 5) continue
      ctx.font = '700 96px "Space Grotesk", sans-serif'
      ctx.fillText(String(i || 60), 318 * Math.sin(a), -318 * Math.cos(a))
    }
    ctx.fillStyle = '#192129'
    ctx.font = 'bold 81px "Space Grotesk", sans-serif'
    ctx.fillText('LIFTAG', 0, -146)
    ctx.beginPath()
    ctx.arc(0, 127, 87, 0, tau)
    ctx.fill()
    ctx.translate(0, 127)
    ctx.fillStyle = '#fcfbe1'
    for (let i = 0; i < 12; i++) {
      ctx.rotate(tau / 12)
      ctx.fillRect(-5, -79, 10, 15)
    }
    ctx.rotate(.85)
    ctx.fillRect(-6, -61, 12, 80)
  })
  part(watch, new CircleGeometry(.862, 80), new MeshBasicMaterial({ map: dial }), .155)
  // The lamp is up and to the left. Let the hand's shadow fall the other way.
  const shade = part(watch, new BoxGeometry(.045, 1.04, .001).translate(0, .272, 0),
    new MeshBasicMaterial({ color: 0x2b2419, transparent: true, opacity: .3, depthWrite: false }), .159)
  shade.position.x = .028
  shade.position.y = -.034
  const hand = group(watch)
  hand.position.z = .186
  part(hand, new BoxGeometry(.037, 1.04, .025), m.signal).position.y = .272
  ring(hand, m.signal, 0, .081, .04, 0)
  ring(hand, m.graphite, 0, .039, .035, .023)
  // A domed crystal closes the case over the hand.
  part(watch, turn([[.88, .19], [.8, .222], [.62, .256], [.34, .281], [0, .29]], 64), glaze(m.obsidian, .3))
  const crown = group(watch)
  crown.position.y = .99
  crown.rotation.x = -Math.PI / 2
  ring(crown, m.alloy, 0, .083, .22, .066)
  ring(crown, m.signal, 0, .158, .154, .203)
  repeat(crown, new BoxGeometry(.016, .02, .112), m.signal, 26, (matrix, i) => {
    const a = i * tau / 26
    matrix.makeRotationZ(a).setPosition(-.156 * Math.sin(a), .156 * Math.cos(a), .203)
  })
  part(watch, new TorusGeometry(.263, .035, 8, 48), m.alloy, -.053).position.y = 1.276
  const stop = group(watch)
  stop.rotation.set(-Math.PI / 2, 0, -.78, 'ZXY')
  ring(stop, m.alloy, 0, .084, .193, 1.028)
  ring(stop, m.graphite, 0, .147, .103, 1.146)
  return {
    watch,
    wind(angle: number) {
      hand.rotation.z = shade.rotation.z = angle
    },
  }
}
