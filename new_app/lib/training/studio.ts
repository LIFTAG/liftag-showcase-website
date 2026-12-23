import {
  BoxGeometry, BufferGeometry, CylinderGeometry, Float32BufferAttribute, Group,
  Line, LineBasicMaterial, MathUtils, MeshBasicMaterial, PerspectiveCamera, Scene,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three'
import { buildBar, buildCup, buildWeight } from './equipment'
import { buildCore } from './core'
import { disposeRig, finishes, group, insignia, part, ring, type Finishes } from './workshop'

const { smoothstep, degToRad } = MathUtils
const tau = Math.PI * 2
const cameraZ = 11.4
const field = 6.8
const focalAngle = 2 * Math.atan(field / (2 * cameraZ)) / degToRad(1)

// Hardware shed by the dumbbell follows the same rails throughout the cycle.
// A short luminous tail picks out each orbit, behind or in front of the metal.
function hardware(parent: Group, m: Finishes, logo: BufferGeometry) {
  const trails = []
  const bolts = []
  const bearing = new CylinderGeometry(.152, .152, .108, 6).rotateX(Math.PI / 2)
  const pin = new CylinderGeometry(.079, .079, .115, 6).rotateX(Math.PI / 2)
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
    const nut = group(parent)
    if (i === 0) {
      ring(nut, m.graphite, 0, .35, .145, 0)
      ring(nut, m.enamel, .32, .358, .055, 0)
      part(nut, logo, m.enamel, .076).scale.setScalar(.23)
    } else {
      part(nut, bearing, m.alloy)
      part(nut, pin, m.recess)
      ring(nut, m.lime, .065, .098, .024, .061)
    }
    const washer = group(parent)
    ring(washer, i === 1 ? m.alloy : m.enamel, .151, .234, .069, 0)
    bolts.push(nut, washer)
  }
  return { trails, bolts }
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
  const logo = insignia()
  const axle = group(rig)
  const bar = buildBar(axle, m)
  const near = buildWeight(rig, m)
  const far = near.clone()
  rig.add(far)
  const hub = buildCore(rig, m)
  const mark = part(hub.body, logo, m.enamel, .13)
  const cup = buildCup(rig, m, logo)
  const { trails, bolts } = hardware(rig, m, logo)
  const ribbon = new BoxGeometry(.083, .238, .018)
  const foil = Array.from({ length: 28 }, (_, i) =>
    part(rig, ribbon, [m.gold, m.alloy, m.enamel][i % 3]))

  let pixels = 1
  const center = new Vector3()
  const socket = new Vector3()
  const face = new Vector3()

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
    const freedom = 1 - smoothstep(phone, .15, .81)
    rig.position.y = .065 * breathe * freedom + .08 * lift - .25 * entrance
    rig.rotation.set(freedom * (y * .15 + .065 * breathe), freedom * (x * .24 + .13 * Math.sin(time * .82)), 0)
    const roll = .61 * lift - .28 * scan - .24 * phone + .34 * bend - .44 * entrance
    axle.rotation.set(-1.57 * win, -.9 * lift - .42 * scan - .25 * phone - .31 * entrance, roll, 'ZYX')
    const open = .67 * entrance + .63 * bend
    const span = 1.72 + open
    const weightScale = lift * 1.07 + scan * .71 + phone * .53 + win * .87
    for (let i = 0; i < 2; i++) {
      const sign = i ? -1 : 1
      const weight = i ? far : near
      center.set(0, 0, sign * span).applyQuaternion(axle.quaternion)
      weight.position.set(
        center.x * lift - sign * ((1.85 + .31 * bend) * scan + (2.12 + load) * phone) - .24 * bend * sign,
        center.y * lift - sign * (.65 * scan + 1.1 * phone + .42 * bend) - (1.82 - sign * .33) * win,
        center.z * lift - (1.24 + sign * .25) * scan - .62 * phone,
      )
      weight.scale.set(weightScale, weightScale, weightScale * (1 - .25 * win))
      weight.quaternion.copy(axle.quaternion)
      weight.rotateY(sign * (.78 * phone + .34 * scan) + bend * sign * .93)
      weight.rotateX(sign * (.38 * scan + .35 * phone) + win * .24)
      weight.rotateZ(-roll + .08 * lift + bend * 1.65 + sign * (.28 * Math.sin(time * .84) * (scan + phone) + load * 2.2))
      if (!i) {
        socket.set(0, 0, .34 + bend * .62).applyQuaternion(weight.quaternion)
          .multiplyScalar(weightScale).add(weight.position)
      }
    }

    bar.visible = lift + win > .001
    bar.scale.set(Math.max(.001, lift + win * 1.37), Math.max(.001, lift + win * 1.37), Math.max(.001, lift + .28 * win))
    bar.position.z = -.80 * win
    const core = hub.body
    core.position.set(socket.x * lift, socket.y * lift - 1.15 * win + .35 * bend,
      socket.z * lift + .52 * scan + .36 * phone + .78 * bend)
    core.rotation.set(-1.33 * win - .13 * scan, -.32 * scan,
      -.13 * scan - .092 * phone, 'ZYX')
    if (lift > 0) core.quaternion.slerp(near.quaternion, lift)
    core.scale.setScalar(1 + .07 * lift)
    hub.deform(scan, phone, win, time)
    mark.visible = lift > .31
    mark.scale.setScalar((.354 + .35 * bend) * smoothstep(lift, .31, .87))
    const trophy = phone > 0 ? smoothstep(win, .43, .95) : win
    cup.visible = trophy > .001
    cup.position.set(0, -.62 + 1.02 * win, 2.35 * win * bend)
    cup.scale.setScalar(trophy)
    cup.rotation.set(.22, .58 * bend, 0)

    for (let i = 0; i < trails.length; i++) {
      const rail = trails[i]
      rail.rotation.set(.88 - .16 * scan + .23 * i + .16 * Math.sin(time * .521 + i),
        .23 * Math.cos(time * .38 + i), -.32 + i * .43 + .35 * lift + bend, 'ZYX')
      rail.rotateZ(.69 * time + i * 2.04 + bend)
      rail.scale.setScalar(.88 + .07 * bend - .14 * phone)
    }
    for (let i = 0; i < bolts.length; i++) {
      const object = bolts[i]
      const a = i * tau / 6 + .31 + .28 * phone + .14 * Math.sin(.65 * time + i) + .62 * bend
      object.position.set((3.02 - .25 * phone) * Math.cos(a), 2.38 * Math.sin(a), .56 * Math.sin(i + time * .75))
      object.scale.setScalar(1 - .5 * phone - .42 * win)
      object.rotation.set(.42 * Math.sin(time + i), .71 * Math.cos(time + i) + 2.6 * bend, i + time * .38)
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
