import {
  BoxGeometry, Euler, MathUtils, PerspectiveCamera, Quaternion, Scene, Vector3, WebGLRenderer,
} from 'three'
import { buildLogbook } from './logbook'
import { buildMeasure } from './measure'
import { buildWatch } from './stopwatch'
import { buildCup } from './trophy'
import { buildBar, buildWeights, changePlate } from './equipment'
import { buildCore } from './core'
import { disposeRig, finishes, group, part } from './workshop'

const { smoothstep, degToRad } = MathUtils
const tau = Math.PI * 2
const cameraZ = 15.6
const field = 6.8
const focalAngle = 2 * Math.atan(field / (2 * cameraZ)) / degToRad(1)

export function createStudio(canvas: HTMLCanvasElement, screen: HTMLDivElement) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context, alpha: true })
  const camera = new PerspectiveCamera(focalAngle, 1, 1, 28)
  camera.position.z = cameraZ
  const scene = new Scene()
  const rig = group(scene)
  const sweep = { value: 0 }
  const m = finishes(sweep)
  const axle = group(rig)
  const bar = buildBar(axle, m)
  const hub = buildCore(rig, m)
  const weights = buildWeights(rig, m)
  const { watch, hand } = buildWatch(rig, m)
  const { near, far } = weights
  const logbook = buildLogbook(rig, m)
  const { book } = logbook
  const red = changePlate(rig, m, '2.5', m.signal)
  const white = changePlate(rig, m, '1.25', m.ivory)
  const cup = buildCup(hub.body, m)
  const measure = buildMeasure(rig)
  const ribbon = new BoxGeometry(.083, .238, .018)
  const foil = Array.from({ length: 28 }, (_, i) =>
    part(rig, ribbon, [m.gold, m.alloy, m.enamel][i % 3]))

  let pixels = 1
  const center = new Vector3()
  const face = new Vector3()
  const tiltAngle = new Euler()
  const podium = new Quaternion()

  function resize(width: number, height: number) {
    if (!width || !height) return
    pixels = height / field
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(MathUtils.clamp(window.devicePixelRatio || 1, 1.25, width < 780 ? 1.65 : 2))
    renderer.setSize(width, height, false)
  }

  // The phone rotates parallel to the viewport before it can receive
  // input. Project the glass in 2D so WebKit also paints and hit-tests the
  // native controls at exactly the same angle and depth as the bezel.
  function projectScreen(amount: number, scan: number) {
    // When leaving the QR code, the rows of the app follow the tiles up
    // the glass. When logging, leave room for the check mark on the plinth.
    const threshold = scan > 0 ? .43 : .727
    if (amount < threshold) {
      screen.style.opacity = '0'
      return
    }
    const e = hub.body.matrixWorld.elements
    face.set(0, 0, .135).applyMatrix4(hub.body.matrixWorld)
    const projection = pixels * cameraZ / (cameraZ - face.z)
    const scale = 2.344 * projection / 310 * (.4 + .6 * amount)
    const reveal = smoothstep(amount, threshold, .92)
    screen.style.clipPath = scan && reveal < 1 ? `inset(${(1 - reveal) * 100}% 0 0)` : 'none'
    screen.style.opacity = String(scan ? Math.min(1, reveal * 3) : reveal)
    screen.style.transform = `matrix(${e[0] * scale},${-e[1] * scale},${-e[4] * scale},${e[5] * scale},
      ${face.x * projection},${-face.y * projection})`
  }

  // A single, reversible four-stop motion score. At any fractional position
  // there are just two non-zero weights. No independent transition timers.
  function draw(position: number, time: number, x: number, y: number, entrance: number, load: number, kg?: number, reps?: number) {
    const p = MathUtils.euclideanModulo(position, 4)
    const bend = Math.sin(Math.PI * (p % 1)) ** 2
    const lift = Math.max(0, 1 - Math.min(p, 4 - p))
    const scan = Math.max(0, 1 - Math.abs(p - 1))
    const phone = Math.max(0, 1 - Math.abs(p - 2))
    const win = Math.max(0, 1 - Math.abs(p - 3))
    const breathe = Math.sin(time * 1.18)
    // The softbox traverses the raised edges together, independent of the
    // surface grain. Travel quickens the reflection across a turn.
    sweep.value = 6.7 * Math.sin(time * .92 + p * Math.PI / 2 - 1.05) + 1.3 * x
    const freedom = (1 - smoothstep(phone, .12, .8)) * .64
    rig.position.set(.065 * lift, .088 * breathe * freedom + .08 * lift + .202 * win, -.4 * entrance)
    rig.scale.setScalar(1 - .126 * win - .066 * bend)
    rig.rotation.set(freedom * (y * .13 + .093 * breathe), freedom * (x * .19 + .14 * Math.sin(time * .82)), 0)

    // Pull the weights away along their own axle first. Once clear, their
    // rolled shoulders flatten out and the plates bank around the tag.
    const roll = .52 + .048 * breathe - .21 * entrance
    axle.rotation.set(0, -.846 + .079 * Math.sin(time * .95) - .128 * entrance, roll, 'ZYX')
    const open = smoothstep(1 - lift, .08, .96)
    const span = 2.155 + .18 * bend
    weights.deform(lift, win)
    const plane = scan + phone
    const twist = .16 * Math.sin(time * .84) + load * 2.2 * phone
    const weightScale = lift + scan * .58 + phone * .6 + win * 1.07
    for (let i = 0; i < 2; i++) {
      const sign = i ? -1 : 1
      const weight = i ? far : near
      center.set(0, 0, sign * span).applyQuaternion(axle.quaternion)
      const stack = -.43 * i - 2.09
      weight.position.set(
        center.x * (1 - open) - sign * ((2.61 * scan + (2.35 + load * .55) * phone) + bend * (.21 + .9 * win)),
        center.y * (1 - open) - sign * (.63 * scan + 1.38 * phone + bend * (.28 - 1.28 * win)) + stack * win,
        center.z * (1 - open) - (1.42 - sign * .22) * plane - .22 * win - .57 * bend,
      )
      weight.scale.setScalar(weightScale)
      tiltAngle.set(-sign * (.43 * scan + .51 * phone) - 1.288 * win,
        sign * (.99 * scan + .77 * phone + bend * .35), sign * (.23 * plane + twist) + .61 * bend, 'YXZ')
      weight.quaternion.copy(axle.quaternion)
      weight.rotateZ(-roll + .17 - sign * entrance * .21)
      weight.quaternion.slerp(podium.setFromEuler(tiltAngle), open)
      weight.rotateZ(sign * smoothstep(1 - lift, .12, 1) * tau)
    }
    const grip = smoothstep(lift, .17, .91)
    bar.scale.set(grip * 1.09, grip * 1.09, grip)
    bar.visible = grip > .001

    const core = hub.body
    const bloom = smoothstep(win, .308, .86)
    const trophy = bloom * (1 + .042 * Math.sin(smoothstep(win, .78, 1) * Math.PI))
    cup.visible = trophy > .001
    cup.scale.setScalar(trophy)
    podium.setFromEuler(tiltAngle.set(.24, -.1 + .58 * bend, 0, 'XYZ'))
    core.position.set(1.89 * lift + bend * (.45 * lift - .25 * phone) - .25 * entrance,
      -1.42 * lift + .08 * scan - 1.28 * win + .19 * bend + .069 * breathe * lift,
      1.38 * lift + .62 * entrance + .52 * scan + .5 * phone + .18 * win + 1.36 * bend)
    core.scale.setScalar(.422 * lift + .896 * scan + phone + .94 * win)
    core.rotation.set(.26 * lift - .21 * scan, -.57 * lift - .39 * scan + .51 * bend + .12 * breathe * lift,
      .26 * lift - .104 * scan - .092 * phone + .26 * bend - .28 * entrance, 'ZYX')
    const tilt = smoothstep(win, .05, .86)
    if (win > 0) core.quaternion.slerp(podium, tilt)
    core.rotateX(-Math.PI / 2 * tilt)
    hub.deform(scan, phone, win, time)

    watch.position.set(-1.88 * lift + .31 * entrance - 2.36 * scan - 2.16 * phone - 2.53 * win - .23 * bend,
      1.39 * lift + 1.61 * scan + 1.02 * phone - .98 * win + .31 * bend + .086 * Math.cos(time * 1.46),
      .47 + .44 * Math.sin(time * 1.12) - 1.28 * win + bend)
    watch.rotation.set(-.26 + .18 * breathe, .57 + .19 * Math.sin(time) + .49 * bend, .39 - .61 * phone - .58 * bend - .39 * entrance, 'ZYX')
    watch.scale.setScalar(.666 * lift + .559 * scan + .72 * phone + .44 * win)
    hand.rotation.z = -tau * (time + 9) / 60

    // A paper set history slips out behind the QR badge. Its final line
    // stays in view during the hand-off from the logger to the podium.
    const paper = smoothstep(1 - lift, .18, .89)
    book.visible = paper > .001
    if (book.visible) {
      logbook.update(kg, reps)
      book.position.set(1.91 * lift + 2.14 * scan + 2.22 * phone + 2.69 * win + .32 * bend,
        -1.42 * lift - 1.55 * scan - 1.21 * phone - .98 * win + .091 * breathe,
        -.57 + .54 * phone + .84 * win)
      book.rotation.set(.24 + .13 * breathe, -.33 - .18 * Math.sin(time * .82) - .81 * bend,
        -.32 * scan + .28 * phone - .21 * win)
      book.scale.setScalar(paper * (.8 * scan + .978 * phone + 1.12 * win))
    }
    const sway = Math.sin(time * .932)
    const loose = 1 - smoothstep(phone, .39, .87)
    red.position.set(.35 * lift + .63 * scan + 1.16 * phone + 2.85 * win - .5 * bend + .26 * Math.cos(time * 1.12),
      2.27 * lift + 2.38 * scan + 2.15 * phone + 1.69 * win + .13 * sway, .35 - 1.28 * phone)
    red.scale.setScalar(.347 * loose)
    red.rotation.set(.94 + .24 * breathe + p * tau, -.47 + .38 * sway, .57 - 1.21 * phone)
    white.position.set(.47 * lift - .56 * scan - 1.11 * phone - 2.84 * win + .61 * bend + .12 * sway,
      -1.43 * lift - 2.19 * scan - 2.11 * phone + 1.94 * win - .083 * sway, 1.14 - 1.71 * phone - .95 * win)
    white.scale.setScalar((.305 + .052 * win) * loose)
    white.visible = red.visible = loose > .001
    white.rotation.set(-.37 - .35 * sway, .76 + .31 * Math.sin(time * 1.2) - tau * p, -.26 + .66 * breathe)

    measure(time, p * tau / 4, scan, phone, win, bend)
    for (let i = 0; i < foil.length; i++) {
      const bit = foil[i]
      bit.visible = win > .12
      if (!bit.visible) continue
      const a = i * 2.4 + time * .26
      bit.position.set((2.3 + .63 * Math.sin(i * 42)) * Math.cos(a), 2.42 * Math.sin(a),
        Math.cos(i * 16 + time) * 1.43)
      bit.rotation.set(i + time * 1.4, i * .72 + time, a - 1.7)
      bit.scale.setScalar(smoothstep(win, .12, .98) * (.8 + .35 * Math.cos(i)))
    }
    renderer.render(scene, camera)
    projectScreen(phone, scan)
  }

  return {
    resize, draw,
    dispose() {
      disposeRig(scene)
      renderer.dispose()
    },
  }
}
