// Equipment for the homepage, in the same studio as the live hero.
// These models are rendered offline. No second WebGL context on a visitor's phone.
import {
  Box3, ExtrudeGeometry, MeshBasicMaterial, OrthographicCamera,
  PlaneGeometry, Scene, Shape, TorusGeometry, Vector3, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { group, finishes, part, print, ring, turn } from '../lib/training/workshop'
import { buildNfc, buildLens } from '../lib/training/optics'
import { buildWatch } from '../lib/training/stopwatch'
import { buildPencil } from '../lib/training/logbook'
import { changePlate } from '../lib/training/equipment'
import { LOGO_MARK_PATH, LOGO_VIEWBOX, MARK_CENTER_X, MARK_CENTER_Y } from '../utils/brand/logoEntry'

const scene = new Scene()
const m = finishes({ value: -1.3 })
const half = Math.PI / 2
const chalk = '#f9f8ed'
const acid = '#cdff00'
const dark = '#111514'
const box = (root, mat, w, h, d, radius, x, y, z) => {
  const block = part(root, new RoundedBoxGeometry(w, h, d, 5, radius), mat)
  block.position.set(x, y, z)
  return block
}

function stamp(root, z, size, draw) {
  const map = print(1024, ctx => {
    ctx.fillStyle = chalk
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    draw(ctx)
  })
  return part(root, new PlaneGeometry(size, size), new MeshBasicMaterial({ map, transparent: true }), z)
}

function mark(ctx, width, colour) {
  ctx.fillStyle = colour
  ctx.save()
  const scale = width / LOGO_VIEWBOX
  ctx.scale(scale, scale)
  ctx.translate(-MARK_CENTER_X, -MARK_CENTER_Y)
  ctx.fill(new Path2D(LOGO_MARK_PATH), 'evenodd')
  ctx.restore()
}

// Cast face and machined hub. The ribbing casts a second rim of highlights.
function bumper(root, version) {
  const trim = [m.enamel, m.ivory, m.signal, m.gold][version - 1]
  const ink = [acid, chalk, '#ff5526', '#ffd47c'][version - 1]
  part(root, turn([
    [.18, -.23], [.9, -.23], [.99, -.16], [1, -.12], [1, .12], [.99, .16],
    [.95, .20], [.92, .21], [.89, .21], [.855, .155], [.54, .155],
    [.51, .188], [.46, .188], [.39, .13], [.34, .13], [.30, .19], [.18, .19],
  ], 192), m.rubber)
  for (const z of [-.105, .105]) ring(root, trim, .993, 1.004, .028, z)
  ring(root, m.graphite, .897, .938, .03, .202)
  ring(root, trim, .855, .873, .025, .175)
  ring(root, m.recess, .24, .32, .03, .192)
  ring(root, m.alloy, .161, .275, .45, 0)
  ring(root, m.graphite, .192, .219, .01, .225)
  ring(root, trim, .443, .459, .014, .19)
  for (let i = 0; i < 80; i++) {
    const grip = group(root)
    grip.rotation.z = Math.PI * i / 40
    box(grip, m.graphite, .025, .022, .15, .009, 0, .996, 0)
  }
  for (const sign of [-1, 1]) {
    const face = group(root)
    face.rotation.z = sign > 0 ? 0 : Math.PI
    stamp(face, .16, 2, ctx => {
      ctx.font = '900 114px Anybody, sans-serif'
      ctx.fillStyle = ink
      if (sign > 0) ctx.fillText('V' + version, 0, -335)
      else {
        ctx.save()
        ctx.translate(0, -344)
        ctx.rotate(Math.PI)
        mark(ctx, 142, ink)
        ctx.restore()
      }
      ctx.fillStyle = chalk
      ctx.font = 'bold 65px "Space Grotesk", sans-serif'
      ctx.translate(-341, 0)
      ctx.rotate(-half)
      for (const [i, letter] of Array.from('LIFTAG').entries()) {
        ctx.save()
        ctx.translate(0, 341)
        ctx.rotate((i - 2.5) * .132)
        ctx.fillText(letter, 0, -341)
        ctx.restore()
      }
    })
    for (const direction of [-1, 1]) {
      for (let j = -1; j <= 1; j++) {
        const ridge = group(face)
        ridge.rotation.z = direction * .79 + j * .114
        box(ridge, m.graphite, .046, .237, .074, .022, 0, .688, .158)
      }
    }
  }
  root.rotation.set(.22, -.46, .17, 'ZYX')
}

function whistle(root) {
  const outline = new Shape()
  outline.moveTo(-1.43, .56)
  outline.lineTo(.12, .56)
  outline.absarc(.12, 0, .56, half, Math.PI * 1.31, true)
  outline.lineTo(-.41, .16)
  outline.lineTo(-1.43, .21)
  outline.closePath()
  part(root, new ExtrudeGeometry(outline, { depth: .62, bevelThickness: .06, bevelSize: .05,
    bevelSegments: 12, curveSegments: 64 }), m.alloy, -.31)
  box(root, m.recess, .024, .226, .56, .01, -1.485, .379, 0)
  box(root, m.rubber, .39, .49, .8, .075, -1.29, .385, 0)
  box(root, m.enamel, .046, .47, .77, .022, -1.057, .383, 0)
  box(root, m.obsidian, .42, .05, .49, .012, -.18, .613, 0)
  box(root, m.graphite, .056, .054, .49, .015, -.366, .63, 0)
  const medallion = group(root)
  medallion.position.x = .12
  ring(medallion, m.graphite, 0, .486, .045, .378)
  ring(medallion, m.alloy, .424, .458, .036, .408)
  stamp(medallion, .41, .766, ctx => mark(ctx, 900, acid))
  const loop = part(root, new TorusGeometry(.165, .06, 16, 64), m.alloy)
  loop.position.set(.785, .19, 0)
  const keyring = part(root, new TorusGeometry(.312, .033, 16, 64), m.alloy)
  keyring.position.set(1.11, .33, .023)
  keyring.rotation.x = .96
  root.rotation.set(.54, -.39, -.36, 'ZYX')
}

function mapPin(root) {
  const pin = new Shape()
  pin.moveTo(0, -1.32)
  pin.bezierCurveTo(-.21, -.98, -.8, -.23, -.8, .25)
  pin.absarc(0, .25, .8, Math.PI, 0, true)
  pin.bezierCurveTo(.8, -.23, .21, -.98, 0, -1.32)
  part(root, new ExtrudeGeometry(pin, { depth: .26, bevelSize: .085, bevelThickness: .08,
    bevelSegments: 14, curveSegments: 80 }), m.enamel, -.13)
  const face = group(root)
  face.position.y = .25
  ring(face, m.alloy, 0, .65, .11, .205)
  ring(face, m.obsidian, 0, .60, .12, .219)
  stamp(face, .28, 1.2, ctx => mark(ctx, 870, acid))
  root.rotation.set(-.19, .46, .18, 'ZYX')
}

function pulley(root) {
  ring(root, m.obsidian, .083, .955, .27, 0)
  for (const z of [-.14, .14]) ring(root, m.graphite, .72, 1, .082, z)
  ring(root, m.alloy, .85, .91, .059, .16)
  for (let i = 0; i < 6; i++) {
    const arm = group(root)
    arm.rotation.z = Math.PI * i / 3
    box(arm, m.graphite, .175, .58, .12, .05, 0, .5, .156)
    ring(arm, m.alloy, .022, .044, .036, .197).position.y = .784
  }
  ring(root, m.graphite, .13, .358, .16, .21)
  ring(root, m.enamel, .262, .298, .04, .276)
  ring(root, m.alloy, .114, .219, .12, .29)
  ring(root, m.recess, 0, .119, .06, .316)
  ring(root, m.graphite, 0, .108, .03, .34)
  stamp(root, .356, .21, ctx => mark(ctx, 960, acid))
}

function shaker(root) {
  const vessel = group(root)
  vessel.rotation.x = -half
  part(vessel, turn([[0,-1.34],[.39,-1.34],[.46,-1.31],[.49,-1.25],[.568,.64],
    [.574,.72],[.565,.91],[0,.91]]), m.graphite)
  ring(vessel, m.enamel, 0, .59, .08, .74)
  ring(vessel, m.obsidian, 0, .605, .22, .875)
  for (let i = 0; i < 68; i++) {
    const grip = group(vessel)
    grip.rotation.z = i * Math.PI / 34
    box(grip, m.graphite, .028, .05, .174, .012, 0, .592, .88)
  }
  part(vessel, turn([[0,.95],[.593,.95],[.585,1.02],[.48,1.21],[.42,1.23],[0,1.23]]), m.rubber)
  ring(vessel, m.enamel, 0, .202, .215, 1.24).position.x = -.208
  box(vessel, m.enamel, .73, .372, .109, .047, .096, 0, 1.38)
  box(vessel, m.obsidian, .136, .4, .195, .045, .395, 0, 1.265)
  stamp(root, .553, 1.65, ctx => {
    ctx.rotate(-half)
    ctx.font = '900 207px Anybody, sans-serif'
    ctx.fillStyle = acid
    ctx.fillText('LIFTAG', -100, 0, 672)
    ctx.translate(352, 0)
    mark(ctx, 205, acid)
  }).rotation.x = .042
  root.rotation.set(.29, -.09, -.38, 'ZYX')
}

function medal(root) {
  ring(root, m.gold, 0, 1, .18, 0)
  ring(root, m.gold, .91, .986, .06, .098)
  ring(root, m.obsidian, .85, .891, .03, .093)
  ring(root, m.gold, .81, .835, .021, .1)
  ring(root, m.recess, 0, .674, .034, .096)
  for (let i = 0; i < 48; i++) {
    const tick = group(root)
    tick.rotation.z = i * Math.PI / 24
    box(tick, m.gold, .03, .077, .042, .014, 0, .741, .096)
  }
  stamp(root, .117, 1.35, ctx => {
    ctx.fillStyle = '#ffdb8d'
    ctx.font = '900 460px Anybody, sans-serif'
    ctx.fillText('PR', 0, 40)
    ctx.font = 'bold 98px "Space Grotesk", sans-serif'
    ctx.fillText('LIFTAG', 0, 296)
    ctx.translate(0, -267)
    mark(ctx, 172, '#ffdb8d')
  })
  const loop = part(root, new TorusGeometry(.16,.049,12,64), m.gold)
  loop.position.y = 1.075
  root.rotation.set(.14, .49, -.21, 'ZYX')
}

export async function shoot() {
  await document.fonts.ready
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 30)
  const renderer = new WebGLRenderer({ alpha: true, antialias: true })
  const shots = {}
  function photo(name, size, make) {
    const root = group(scene)
    make(root)
    const bounds = new Box3().setFromObject(root, true)
    const span = bounds.getSize(new Vector3())
    const center = bounds.getCenter(new Vector3())
    const width = Math.max(span.x, span.y) * 1.015
    camera.position.copy(center)
    camera.position.z += 10
    camera.zoom = 2 / width
    camera.updateProjectionMatrix()
    renderer.setSize(size * 2, size * 2)
    renderer.render(scene, camera)
    shots[name] = { size, url: renderer.domElement.toDataURL() }
    scene.remove(root)
  }
  photo('pulley', 256, pulley)
  photo('pin', 384, mapPin)
  photo('whistle', 640, whistle)
  photo('shaker', 480, shaker)
  photo('medal', 448, medal)
  photo('coil', 360, root => { buildNfc(root, m).tag.rotation.set(.3, -.55, -.5) })
  photo('lens', 336, root => { buildLens(root, m).rotation.set(.23, -.6, .35) })
  photo('timer', 352, root => {
    const dial = buildWatch(root, m)
    dial.wind(-1.1)
    dial.watch.rotation.set(.2, -.47, -.5)
  })
  photo('pencil', 448, root => { buildPencil(root, m).rotation.set(.2, .17, -.5) })
  photo('change', 304, root => { changePlate(root, m, '2.5', m.signal).rotation.set(.24, -.71, -.22) })
  for (let v = 1; v <= 4; v++) photo('v' + v, 800, root => bumper(root, v))
  renderer.dispose()
  return shots
}
