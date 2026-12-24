import {
  AdditiveBlending, CanvasTexture, DataTexture, DoubleSide, Group, InstancedMesh,
  LatheGeometry, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshMatcapMaterial,
  SRGBColorSpace, Vector2,
  type BufferGeometry, type Material, type Object3D,
} from 'three'

// Paint a small studio reflection map once per finish. Each pixel is the
// normal of a mirror ball. The same strip lights then sweep across the turned
// edges, the polished sleeve and the much softer urethane as the rig turns.
function finish(sweep: { value: number }, base: number[] | 'gold', spec = [0, 0, 0], softness = .32, grain = 0) {
  const size = 256
  const pixels = new Uint8Array(size * size * 4)
  const light = (distance: number, width: number) => {
    const x = Math.max(0, Math.min(1, .5 + (width - Math.abs(distance)) / softness))
    return x * x * (3 - 2 * x)
  }
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      let x = (2 * i + 1) / size - 1
      let y = (2 * j + 1) / size - 1
      const length = Math.max(1, Math.hypot(x, y))
      x /= length
      y /= length
      const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
      const u = 2 * x * z
      const v = 2 * y * z
      const front = 2 * z * z - 1
      if (base === 'gold') {
        // Warm reflection cards wrap the cup vertically. Dark gaps between
        // cards define the curves, even at grazing angles on the two handles.
        const theta = Math.atan2(u, front) + .16 * v
        const left = light(theta + 1.53, .42) * light(v, .79)
        const edge = light(theta - 2.37, .16) + light(theta + 2.62, .095)
        const fill = light(theta + .29, .45) * light(v + .42, .55)
        const softbox = light(theta - 1.04, .27) * light(v + .17, .71)
        const pin = light(theta + .89, .04) + light(theta - .72, .033)
        const ceiling = light(v - .79, .146) + .63 * light(v + .96, .08)
        const energy = .29 + .23 * z + .24 * y + .41 * (1 - z) ** 3
          + (1.15 + .63 * v) * left + 1.18 * edge + .65 * fill + (1.09 - .42 * v) * softbox
          + .84 * pin + 1.09 * ceiling - .125 * light(theta - .35, .145)
        pixels[(j * size + i) * 4] = Math.min(255, 265 * energy)
        pixels[(j * size + i) * 4 + 1] = Math.min(255, 184 * energy)
        pixels[(j * size + i) * 4 + 2] = Math.min(255, 91 * energy + 128 * Math.max(0, energy - 1.08))
      } else {
        // A warm overhead bank and a cool one behind the right shoulder.
        // Narrow black flags between them leave a dark line in polished metal.
        const theta = Math.atan2(u, front)
        const key = light(v - .21 * u - .69, .18) * light(front - .28, .63)
        const strip = light(theta + 1.53 + .34 * v, .155) * light(v, .84)
        const bounce = light(v + .81 - .11 * u, .06) * light(front + .18, .43)
        const right = light(theta - 2.13 + .18 * v, .27)
        const edge = light(theta + 2.67 - .22 * v, .16) * light(v - .22, .72)
        const horizon = light(v + .22, .18) * light(theta - .23, .79)
        const rim = (1 - z) ** 3
        const diffuse = .39 + .55 * z + .37 * y - .17 * x
        const warm = key + .9 * strip + .55 * bounce + edge + .28 * horizon
        const cool = .18 * Math.max(0, y) + 1.23 * rim + 1.06 * right
        for (let k = 0; k < 3; k++) {
          const reflection = warm * [1.12, 1.065, .94][k] + cool * [.62, .83, 1.18][k]
          pixels[(j * size + i) * 4 + k] = Math.min(255, Math.max(0, base[k] * diffuse + spec[k] * reflection))
        }
      }
      pixels[(j * size + i) * 4 + 3] = 255
    }
  }
  const matcap = new DataTexture(pixels, size, size)
  matcap.colorSpace = SRGBColorSpace
  matcap.magFilter = LinearFilter
  matcap.minFilter = LinearMipmapLinearFilter
  matcap.generateMipmaps = true
  matcap.needsUpdate = true
  const material = new MeshMatcapMaterial({ matcap, side: DoubleSide })
  if (grain || base === 'gold') {
    // Moulded surface speckle is fixed to the part, independent of the lights.
    material.onBeforeCompile = shader => {
      shader.uniforms.grain = { value: grain }
      shader.uniforms.sweep = sweep
      shader.vertexShader = 'varying vec3 localPos;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nlocalPos = position;')
      shader.fragmentShader = 'uniform float sweep; uniform float grain; varying vec3 localPos;\n' + shader.fragmentShader.replace(
        '#include <colorspace_fragment>', `
          #include <colorspace_fragment>
          float strip = vViewPosition.x - .42 * vViewPosition.y + sweep;
          float width = abs(strip + .35 * normal.x);
          float broad = 1. - smoothstep(.02, 1.03, width);
          float pin = 1. - smoothstep(.01, .068, width);
          float catchLight = smoothstep(-.4, .94, dot(normal, vec3(-.57, .71, .414)));
          // Coarse rubber spreads the lamp. Only a smooth finish shows its filament.
          float gloss = max(0., 1. - 20. * grain);
          gl_FragColor.rgb += (.108 * broad + .115 * pin * gloss) * catchLight;
          vec3 p = fract(floor(localPos * 240.) * vec3(.1031, .1030, .0973));
          p += dot(p, p.yzx + 33.33);
          gl_FragColor.rgb += grain * (fract((p.x+p.y)*p.z)-.5);
        `)
    }
  }
  return material
}

export function finishes(sweep: { value: number }) {
  return {
    obsidian: finish(sweep, [12, 13, 16], [68, 65, 61], .41, .02),
    ivory: finish(sweep, [249, 253, 245], [74, 79, 81], .46),
    rubber: finish(sweep, [26, 29, 34], [73, 74, 74], .46, .049),
    graphite: finish(sweep, [19, 23, 30], [102, 108, 118], .26, .023),
    recess: finish(sweep, [9, 11, 13], [22, 24, 29], .52),
    alloy: finish(sweep, [72, 81, 87], [222, 226, 227], .15, .008),
    gold: finish(sweep, 'gold', undefined, .26, .011),
    enamel: finish(sweep, [210, 253, 0], [66, 65, 72], .49, .024),
    signal: finish(sweep, [255, 76, 34], [96, 95, 78], .4),
  }
}

export type Finishes = ReturnType<typeof finishes>

// Clear glass only adds the highlights of a dark finish to what lies below,
// so a printed dial keeps its contrast between the reflections.
export function glaze(finish: MeshMatcapMaterial, opacity: number) {
  const glass = finish.clone()
  glass.transparent = true
  glass.depthWrite = false
  glass.blending = AdditiveBlending
  glass.opacity = opacity
  return glass
}

export function group(parent: Object3D) {
  const object = new Group()
  parent.add(object)
  return object
}

export function part(parent: Object3D, geometry: BufferGeometry, material: Material, z = 0) {
  const mesh = new Mesh(geometry, material)
  mesh.position.z = z
  parent.add(mesh)
  return mesh
}

// Profiles are specified in the machinist's coordinate system (radius, depth).
export function turn(profile: number[][], sides = 112) {
  return new LatheGeometry(profile.map(([r, z]) => new Vector2(r, z)), sides)
    .rotateX(Math.PI / 2)
}

export function ring(parent: Object3D, mat: Material, inner: number, outer: number, depth: number, z: number) {
  const b = Math.min(.035, depth * .21, (outer - inner) * .28)
  const h = depth / 2
  return part(parent, turn([
    [inner, -h + b], [inner + b, -h], [outer - b, -h], [outer, -h + b],
    [outer, h - b], [outer - b, h], [inner + b, h], [inner, h - b], [inner, -h + b],
  ]), mat, z)
}

export function repeat(parent: Object3D, geo: BufferGeometry, mat: Material, count: number,
  transform: (matrix: Matrix4, index: number) => void) {
  const instances = new InstancedMesh(geo, mat, count)
  const matrix = new Matrix4()
  for (let i = 0; i < count; i++) {
    transform(matrix.identity(), i)
    instances.setMatrixAt(i, matrix)
  }
  parent.add(instances)
  return instances
}

export function print(size: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.translate(size / 2, size / 2)
  ctx.scale(size / 1000, size / 1000)
  draw(ctx)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 4
  return map
}

export function disposeRig(root: Object3D) {
  const resources = new Set<{ dispose(): void }>()
  root.traverse(object => {
    if (!(object instanceof Mesh)) return
    if (object instanceof InstancedMesh) resources.add(object)
    resources.add(object.geometry)
    resources.add(object.material)
    if (object.material.matcap) resources.add(object.material.matcap)
    if (object.material.map) resources.add(object.material.map)
  })
  for (const resource of resources) resource.dispose()
}
