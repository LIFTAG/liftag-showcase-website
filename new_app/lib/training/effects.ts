import {
  Euler, InstancedMesh, MathUtils, Matrix4, MeshBasicMaterial, OctahedronGeometry, PlaneGeometry, Vector3,
  type CanvasTexture, type Group, type Object3D,
} from 'three'
import { setHistory } from './setHistory'
import { group, part, print, repeat, type Finishes } from './workshop'

const tau = Math.PI * 2

// A fixed scatter keeps the paused pose, the reverse scrub and the stills
// identical. Don't seed Three's global random number generator.
function noise(n: number) {
  const x = Math.sin(n * 78.233 + 4.12) * 43758.5453
  return x - Math.floor(x)
}

function layer(parent: Object3D, texture: CanvasTexture, size: number, depth: number) {
  const material = new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false })
  return part(parent, new PlaneGeometry(size, size), material, depth)
}

// Chalk is densest near the grip. Draw strands of dust in two fans, then
// suspend the coarser fragments at different depths around the shaft.
export function buildChalk(parent: Group) {
  const chalk = group(parent)
  const dust = print(768, ctx => {
    for (let i = 0; i < 68; i++) {
      const t = noise(i + 82)
      const x = (noise(i) - .5) * 423 * t
      const y = (i % 2 ? -1 : 1) * (37 + t * 252)
      const cloud = ctx.createRadialGradient(x, y, 0, x, y, 23 + noise(i + 32) * 69)
      cloud.addColorStop(0, '#e9f4ff1a')
      cloud.addColorStop(1, '#e9f4ff00')
      ctx.fillStyle = cloud
      ctx.fillRect(x - 93, y - 93, 186, 186)
    }
    ctx.fillStyle = '#ecf6ff'
    for (let i = 0; i < 80; i++) {
      const angle = (i % 2) * Math.PI + .48 + noise(i) * 1.91
      const length = 150 + 278 * noise(i + 56)
      const curve = .6 * (noise(i * 35) - .5)
      const plume = 4 + 30 * noise(i * 27)
      for (let j = 0; j < 140; j++) {
        const f = j / 140
        const n = 140 * i + j
        const d = 30 + f * length
        const a = angle + f * curve
        const spread = plume * (.4 + f)
        const x = d * Math.cos(a) + spread * (noise(n) * 2 - 1)
        const y = d * Math.sin(a) + spread * (noise(n + 211) * 2 - 1)
        const r = .55 + 1.95 * noise(n + 573) ** 4
        ctx.globalAlpha = (.14 + noise(n + 351) * .68) * (1 - f * f)
        ctx.fillRect(x, y, r, r)
      }
    }
  })
  const powder = layer(chalk, dust, 8.27, -2.74)
  const chips = repeat(chalk, new OctahedronGeometry(1), new MeshBasicMaterial({
    color: 0xedf6ff, transparent: true, opacity: .8, depthWrite: false,
  }), 83, (mat, i) => {
    const a = i * 2.4
    const radius = 1.02 + 1.99 * noise(i)
    const r = .009 + noise(i + 20) ** 2 * .031
    mat.makeRotationZ(a * 2.3).scale(new Vector3(r, r * .68, r * .51))
    mat.setPosition(Math.cos(a) * radius, Math.sin(a) * radius * .9, noise(i + 47) * 2.75 - 1.75)
  })
  return (amount: number, time: number, entrance: number) => {
    const t = MathUtils.smoothstep(amount, .38, .95)
    chalk.visible = t > .001
    if (!chalk.visible) return
    chalk.scale.setScalar(.6 + .4 * t + .13 * entrance)
    powder.material.opacity = .82 * t
    powder.rotation.z = .049 * Math.sin(time)
    chips.material.opacity = .78 * t
    chips.rotation.set(.13 * Math.sin(time), time * .12, time * .085)
  }
}

// The aerial in the corner sends a pulse down these traces as the light
// crosses the print. Keep all the traces on a separate plane behind the tag.
export function buildCircuit(parent: Group) {
  const tracks = print(768, ctx => {
    ctx.lineWidth = 2
    ctx.strokeStyle = ctx.fillStyle = '#88ffec'
    for (let k = 0; k < 2; k++) {
      ctx.rotate(Math.PI)
      for (let i = 0; i < 6; i++) {
        const x = 52 + i * 12
        const y = -216 - i * 15
        const end = 286 - i * 36 + 9 * Math.sin(i * 2.4 + k)
        ctx.beginPath()
        ctx.moveTo(-x, -65)
        ctx.lineTo(-x, y + 84)
        ctx.lineTo(-x + 84, y)
        ctx.lineTo(end - 38, y)
        ctx.lineTo(end - 13, y - 25)
        ctx.lineTo(end, y - 25)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(end + 6, y - 25, 6, 0, tau)
        if (i % 2) ctx.fill()
        else ctx.stroke()
      }
    }
  })
  const board = layer(parent, tracks, 9.88, -2.35)
  const light = print(96, ctx => {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 500)
    glow.addColorStop(0, '#fff')
    glow.addColorStop(.15, '#8affeb')
    glow.addColorStop(.42, '#5affef59')
    glow.addColorStop(1, '#17ffd000')
    ctx.fillStyle = glow
    ctx.fillRect(-500, -500, 1000, 1000)
  })
  const beacons = [-1, 1].map(() => layer(board, light, .43, .01))
  return (amount: number, time: number) => {
    const lock = MathUtils.smoothstep(amount, .37, .98)
    board.visible = lock > .001
    if (!board.visible) return
    board.material.opacity = .32 * lock
    board.rotation.z = -.095
    board.scale.setScalar(.78 + .22 * lock)
    const t = (time * .65 + .72) % 1
    for (let i = 0; i < beacons.length; i++) {
      const sign = i ? -1 : 1
      const light = beacons[i]
      light.position.set(sign * (t * 2.11 + .32), sign * 2.134, .01)
      light.material.opacity = lock * Math.sin(Math.PI * t)
    }
  }
}

// The same volume series is drawn in the book and on the glass. Update
// the graph paper only when an input changes, even when playback is paused.
export function buildPlot(parent: Group) {
  const graph = print(768, () => {})
  const ctx = (graph.image as HTMLCanvasElement).getContext('2d')!
  const paper = layer(parent, graph, 7.36, -1.32)
  paper.rotation.z = .085
  const halo = layer(paper, print(128, ctx => {
    ctx.strokeStyle = '#ddff49'
    ctx.lineWidth = 35
    ctx.beginPath()
    ctx.arc(0, 0, 464, 0, tau)
    ctx.stroke()
  }), .47, .015)
  let last: number | undefined = NaN
  function plot(volume?: number) {
    ctx.clearRect(-500, -500, 1000, 1000)
    ctx.fillStyle = '#d1e5ff55'
    for (let i = -10; i <= 10; i++) {
      ctx.fillRect(-500, i * 48, 1000, 1.55)
      ctx.fillRect(i * 48, -500, 1.55, 1000)
    }
    const dots = setHistory(volume).map(([x, y]) => [662 * x - 331, 105 - 210 * y])
    ctx.lineWidth = 4
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#e0ff68'
    ctx.beginPath()
    for (const [x, y] of dots) ctx.lineTo(x, y)
    ctx.stroke()
    ctx.fillStyle = '#344069'
    for (const [x, y] of dots) {
      ctx.beginPath()
      ctx.arc(x, y, 10, 0, tau)
      ctx.fill()
      ctx.stroke()
    }
    const [x, y] = dots[dots.length - 1]
    ctx.fillStyle = '#daff17'
    ctx.fill()
    halo.position.set(x * .00736, -y * .00736, .015)
    ctx.globalCompositeOperation = 'destination-in'
    const shade = ctx.createRadialGradient(0, 0, 232, 0, 0, 454)
    shade.addColorStop(0, '#fff')
    shade.addColorStop(.65, '#ffffffae')
    shade.addColorStop(1, '#ffffff00')
    ctx.fillStyle = shade
    ctx.fillRect(-500, -500, 1000, 1000)
    ctx.globalCompositeOperation = 'source-over'
    graph.needsUpdate = true
    last = volume
  }
  return (amount: number, time: number, volume?: number) => {
    const t = MathUtils.smoothstep(amount, .51, .96)
    paper.visible = t > .001
    if (!paper.visible) return
    if (volume !== last) plot(volume)
    paper.material.opacity = .8 * t
    paper.scale.setScalar(.75 + .25 * t)
    const age = (time * .58 + .24) % 1
    halo.scale.setScalar(.42 + age)
    halo.material.opacity = t * (1 - age)
  }
}

// A soft fan of light behind the handles. The fine rays rotate separately
// from the specular highlights, which are anchored to the gold itself.
export function buildSpotlight(parent: Group) {
  const rays = layer(parent, print(512, ctx => {
    for (let i = 0; i < 80; i++) {
      const length = 263 + noise(i) * 185
      const light = ctx.createLinearGradient(0, 0, 0, -length)
      light.addColorStop(0, '#ffbf56b3')
      light.addColorStop(.49, '#ffe2963e')
      light.addColorStop(1, '#ffa53c00')
      ctx.fillStyle = light
      ctx.rotate(2.4)
      ctx.globalAlpha = .26 + .72 * noise(i + 46)
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(-2, -length)
      ctx.lineTo(3 + 34 * noise(i + 15), -length)
      ctx.fill()
    }
  }), 9.28, -2.35)
  rays.position.y = .28
  return (amount: number, time: number) => {
    rays.visible = amount > .001
    if (!rays.visible) return
    rays.rotation.z = .04 * time
    rays.scale.setScalar(.54 + .46 * amount)
    rays.material.opacity = .72 * amount
  }
}

export function buildGlints(cup: Group) {
  const spark = print(128, ctx => {
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 492)
    light.addColorStop(0, '#fff')
    light.addColorStop(.25, '#fff9bc74')
    light.addColorStop(1, '#ffcd5000')
    ctx.fillStyle = light
    ctx.fillRect(-500, -500, 1000, 1000)
    ctx.fillStyle = '#fffef5'
    ctx.beginPath()
    ctx.moveTo(0, -466)
    for (let i = 0; i < 4; i++) {
      ctx.quadraticCurveTo(22, -22, 466, 0)
      ctx.rotate(tau / 4)
    }
    ctx.fill()
  })
  const hits = [[-1.06, 2.35, .91], [2.09, 1.99, .19], [.38, 1.29, 1.25], [-.62, -1.32, .53]]
    .map(([x, y, z]) => {
      const glint = layer(cup, spark, .78, z)
      glint.position.set(x, y, z)
      return glint
    })
  return (time: number) => {
    for (let i = 0; i < hits.length; i++) {
      const t = Math.max(0, Math.cos(time * 2.15 + i * tau / 4))
      hits[i].visible = t > .2
      hits[i].scale.setScalar(t ** 5)
      hits[i].rotation.z = t * .6 - .47
    }
  }
}

// A slight curl in the foil catches successive bands of light as it
// tumbles. Smaller pieces fall farther back, behind the handles.
export function buildConfetti(parent: Group, m: Finishes) {
  const foil = new PlaneGeometry(.09, .246, 1, 8)
  const { position } = foil.attributes
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    position.setZ(i, 2.98 * y ** 2 + position.getX(i) * y * 4)
  }
  foil.computeVertexNormals()
  const pieces = [m.gold, m.alloy, m.enamel].map((material, index) => {
    const bits = new InstancedMesh(foil, material, [17, 8, 6][index])
    parent.add(bits)
    bits.frustumCulled = false
    return bits
  })
  const matrix = new Matrix4()
  const tumble = new Euler()
  const scale = new Vector3()
  return (amount: number, time: number) => {
    let n = 0
    for (const bits of pieces) {
      bits.visible = amount > .001
      if (!bits.visible) continue
      for (let i = 0; i < bits.count; i++, n++) {
        const a = n * 2.4
        const age = (time * (.125 + noise(n + 23) * .09) + noise(n)) % 1
        const z = noise(n + 117) * 2.8 - 1.53
        const width = 1.14 + 2.31 * noise(n + 86)
        const x = (n % 2 ? -1 : 1) * width + .31 * Math.sin(a + time * 1.43)
        const y = 3.08 - age * 5.86 + .147 * Math.cos(a + time * 2)
        const size = amount * (.81 + .24 * z) * Math.min(1, age * 9, (1 - age) * 6)
        tumble.set(time * 2.4 + a, time + n, a + Math.sin(time * 1.66 + n))
        matrix.makeRotationFromEuler(tumble).scale(scale.setScalar(size)).setPosition(x, y, z)
        bits.setMatrixAt(i, matrix)
      }
      bits.instanceMatrix.needsUpdate = true
    }
  }
}
