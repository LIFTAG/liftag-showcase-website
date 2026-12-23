import {
  BoxGeometry, BufferGeometry, Euler, Float32BufferAttribute, Group,
  Line, LineBasicMaterial, MathUtils, MeshBasicMaterial, PerspectiveCamera, Quaternion, Scene,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three'
import { buildCup } from './trophy'
import { buildBar, buildWeights } from './equipment'
import { buildCore } from './core'
import { disposeRig, finishes, group, part } from './workshop'

const { smoothstep, degToRad } = MathUtils
const tau = Math.PI * 2
const cameraZ = 11.4
const field = 6.8
const focalAngle = 2 * Math.atan(field / (2 * cameraZ)) / degToRad(1)

// A short luminous tail picks out each orbit around the equipment.
function orbits(parent: Group) {
  const trails = []
  const spark = new SphereGeometry(.032, 12, 8)
  const glow = new MeshBasicMaterial({ color: 0xe7ff72 })
  for (let i = 0; i < 3; i++) {
    const rail = group(parent)
    const radius = 3.38 - .16 * i
    const points = []
    const colors = []
    for (let j = 0; j <= 200; j++) {
      const t = j / 200
      points.push(new Vector3(radius * Math.cos(t * tau), radius * Math.sin(t * tau), 0))
      colors.push(.63, 1, .02, .06 + .86 * t ** 9)
    }
    const geo = new BufferGeometry().setFromPoints(points)
    geo.setAttribute('color', new Float32BufferAttribute(colors, 4))
    rail.add(new Line(geo, new LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })))
    part(rail, spark, glow).position.x = radius
    trails.push(rail)
  }
  return trails
}

export function createStudio(canvas: HTMLCanvasElement, screen: HTMLDivElement) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context, alpha: true })
  const camera = new PerspectiveCamera(focalAngle, 1, 1, 28)
  camera.position.z = cameraZ
  const scene = new Scene()
  const rig = group(scene)
  const m = finishes()
  const axle = group(rig)
  const bar = buildBar(axle, m)
  const hub = buildCore(rig, m)
  const weights = buildWeights(rig, hub.body, m)
  const { near, far } = weights
  const cup = buildCup(hub.body, m)
  const trails = orbits(rig)
  const ribbon = new BoxGeometry(.083, .238, .018)
  const foil = Array.from({ length: 28 }, (_, i) =>
    part(rig, ribbon, [m.gold, m.alloy, m.enamel][i % 3]))

  let pixels = 1
  const center = new Vector3()
  const socket = new Vector3()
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
  function projectScreen(amount: number) {
    if (amount < .675) {
      screen.style.opacity = '0'
      return
    }
    const e = hub.body.matrixWorld.elements
    face.set(0, 0, .135).applyMatrix4(hub.body.matrixWorld)
    const projection = pixels * cameraZ / (cameraZ - face.z)
    const scale = 2.344 * projection / 310 * (.4 + .6 * amount)
    screen.style.opacity = String(smoothstep(amount, .675, .945))
    screen.style.transform = `matrix(${e[0] * scale},${-e[1] * scale},${-e[4] * scale},${e[5] * scale},
      ${face.x * projection},${-face.y * projection})`
  }

  // A single, reversible four-stop motion score. At any fractional position
  // there are just two non-zero weights. No independent transition timers.
  function draw(position: number, time: number, x: number, y: number, entrance: number, load: number) {
    const p = MathUtils.euclideanModulo(position, 4)
    const bend = Math.sin(Math.PI * (p % 1)) ** 2
    const lift = Math.max(0, 1 - Math.min(p, 4 - p))
    const scan = Math.max(0, 1 - Math.abs(p - 1))
    const phone = Math.max(0, 1 - Math.abs(p - 2))
    const win = Math.max(0, 1 - Math.abs(p - 3))
    const breathe = Math.sin(time * 1.18)
    const freedom = (1 - smoothstep(phone, .15, .81)) * (1 - .55 * lift - .55 * win - .52 * scan)
    rig.position.set(.13 * lift, .065 * breathe * freedom + .12 * lift - .15 * entrance, -.34 * entrance)
    rig.rotation.set(freedom * (y * .15 + .065 * breathe), freedom * (x * .24 + .13 * Math.sin(time * .82)), 0)
    const roll = .55 * lift - .28 * scan - .24 * phone + .34 * bend - .208 * entrance
    axle.rotation.set(-.23 * win, -.934 * lift - .42 * scan - .25 * phone - .046 * entrance, roll, 'ZYX')
    const span = 2.01 + .38 * bend
    weights.deform(lift)
    const weightScale = win > 0
      ? (1 - smoothstep(win, .12, .87)) * (phone > 0 ? .65 : 1)
      : lift + scan * .665 + phone * .65
    const twist = .15 * Math.sin(time * .84) * (scan + phone) + load * 2.2 * phone
    // Keep the outside edges inside the narrow mobile crop, including
    // while the plates turn face-on halfway through the move.
    const spacing = 2.37 * scan + (2.24 + load * .55) * phone + (.08 + 1.65 * win) * bend
    axle.position.z = -2.8 * win
    for (let i = 0; i < 2; i++) {
      const sign = i ? -1 : 1
      const weight = i ? far : near
      center.set(0, 0, sign * span).applyQuaternion(axle.quaternion)
      weight.position.set(
        center.x * lift - sign * spacing,
        center.y * lift - sign * (.29 * scan + 1.15 * phone + .42 * bend) - .54 * win,
        center.z * lift - (1.24 + sign * .25) * scan - .62 * phone + axle.position.z,
      )
      weight.visible = weightScale > .001
      weight.scale.setScalar(weightScale)
      weight.quaternion.copy(axle.quaternion)
      weight.rotateY(.22 * scan + .15 * phone + sign * (.69 * phone + .73 * scan + bend * .51))
      weight.rotateX(sign * (.31 * scan + .35 * phone) + win * .24)
      weight.rotateZ(-roll + .08 * lift + bend * 1.65 + sign * twist)
    }

    bar.scale.setScalar(win > 0 ? smoothstep(lift, .29, 1) : lift)
    bar.visible = bar.scale.x > .001

    const core = hub.body
    const trophy = smoothstep(win, .38, 1)
    cup.visible = trophy > .001
    cup.scale.setScalar(trophy)
    podium.setFromEuler(tiltAngle.set(.32, -.12 + .58 * bend, 0))
    // The phone becomes the top of the plinth. Align it with the foot and
    // rotate it with the cup as the surrounding parts retract.
    core.position.set(0, -1.553 * win, 0).applyQuaternion(podium)
    core.position.y += .35 * bend
    core.position.z += .52 * scan + .36 * phone + .78 * bend
    // Pull the circular face clear of the rim before unfolding the tag.
    const dock = smoothstep(lift, .13, 1)
    socket.set(0, 0, .61 + .85 * (1 - smoothstep(lift, .65, 1))).applyQuaternion(near.quaternion)
      .multiplyScalar(near.scale.x).add(near.position)
    core.position.lerp(socket, dock)
    core.position.z += 1.4 * bend * dock
    core.rotation.set(-.13 * scan, -.32 * scan, -.13 * scan - .092 * phone, 'ZYX')
    const tilt = smoothstep(win, .05, .86)
    if (win > 0) core.quaternion.slerp(podium, tilt)
    core.rotateX(-Math.PI / 2 * tilt)
    if (lift > 0) core.quaternion.slerp(near.quaternion, dock * (1 - tilt))
    hub.deform(scan, phone, win, time)

    for (let i = 0; i < trails.length; i++) {
      const rail = trails[i]
      rail.visible = win < .999
      rail.rotation.set(.88 - .16 * scan + .23 * i + .16 * Math.sin(time * .521 + i),
        .23 * Math.cos(time * .38 + i), -.32 + i * .43 + .35 * lift + bend, 'ZYX')
      rail.rotateZ(.69 * time + i * 2.04 + bend)
      rail.scale.setScalar((.88 + .07 * bend - .14 * phone) * (1 - win))
    }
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
    projectScreen(phone)
  }

  return {
    resize, draw,
    dispose() {
      disposeRig(scene)
      renderer.dispose()
    },
  }
}
