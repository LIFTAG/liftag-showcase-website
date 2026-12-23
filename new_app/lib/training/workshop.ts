import {
  CanvasTexture, DataTexture, DoubleSide, ExtrudeGeometry, Group, InstancedMesh,
  LatheGeometry, Line, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshMatcapMaterial,
  Path, Shape, SRGBColorSpace, Vector2,
  type BufferGeometry, type Material, type Object3D,
} from 'three'

// Paint a small studio reflection map once per finish. Each pixel is the
// normal of a mirror ball. The same strip lights then sweep across the turned
// edges, the polished sleeve and the much softer urethane as the rig turns.
function finish(base: number[] | 'gold', spec = [0, 0, 0], softness = .32, grain = 0) {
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
        pixels[(j * size + i) * 4 + 1] = Math.min(255, 178 * energy)
        pixels[(j * size + i) * 4 + 2] = Math.min(255, 67 * energy + 108 * Math.max(0, energy - 1.18))
      } else {
        const key = light(v - .22 * u - .68, .18) * light(front - .28, .63)
        const strip = light(u + .85 + v * .13, .075) * light(front, .7)
        const bounce = light(v + .81 - .11 * u, .06) * light(front + .18, .43)
        const side = light(u - .64 + .14 * v, .12) * light(front + .5, .47)
        const rim = (1 - z) ** 3
        const diffuse = .38 + .47 * z + .34 * y - .18 * x
        const white = key + .86 * strip + .65 * bounce + .16 * Math.max(0, y) + 1.32 * rim
        for (let k = 0; k < 3; k++) {
          const reflection = white + side * [1.05, 1.35, .29][k] + rim * x * [.14, .2, -.36][k]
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
  if (grain) {
    // Moulded surface speckle is fixed to the part, independent of the lights.
    material.onBeforeCompile = shader => {
      shader.uniforms.grain = { value: grain }
      shader.vertexShader = 'varying vec3 localPos;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\nlocalPos = position;')
      shader.fragmentShader = 'uniform float grain; varying vec3 localPos;\n' + shader.fragmentShader.replace(
        '#include <colorspace_fragment>', `
          #include <colorspace_fragment>
          vec3 p = fract(floor(localPos * 240.) * vec3(.1031, .1030, .0973));
          p += dot(p, p.yzx + 33.33);
          gl_FragColor.rgb += grain * (fract((p.x+p.y)*p.z)-.5);
        `)
    }
  }
  return material
}

export function finishes() {
  return {
    obsidian: finish([12, 13, 16], [68, 65, 61], .41, .02),
    ivory: finish([249, 253, 245], [74, 79, 81], .46),
    rubber: finish([32, 35, 40], [70, 76, 84], .57, .067),
    graphite: finish([24, 27, 31], [108, 116, 124], .32, .025),
    recess: finish([9, 11, 13], [22, 24, 29], .52),
    alloy: finish([52, 59, 67], [235, 239, 249], .18),
    lime: finish([195, 239, 4], [113, 127, 71], .46, .035),
    gold: finish('gold'),
    enamel: finish([221, 255, 0], [98, 129, 80], .3),
  }
}

export type Finishes = ReturnType<typeof finishes>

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

// A cast version of the arrow and barbell from the LIFTAG roundel.
export function insignia() {
  const mark = new Shape()
  mark.absarc(0, 0, 1, 0, Math.PI * 2, false)
  const hole = new Path()
  hole.moveTo(-.744, -.31)
  hole.absarc(0, 0, .806, Math.PI + .395, Math.PI * 1.326, true)
  hole.quadraticCurveTo(-.44, -.62, -.435, -.51)
  hole.lineTo(.365, -.51).lineTo(.365, -.59)
  hole.bezierCurveTo(.365, -.65, .445, -.65, .445, -.59)
  hole.lineTo(.445, -.56).lineTo(.506, -.56).lineTo(.506, -.28)
  hole.lineTo(.445, -.28).lineTo(.445, -.25)
  hole.bezierCurveTo(.445, -.19, .365, -.19, .365, -.25)
  hole.lineTo(.365, -.325).lineTo(-.36, -.325)
  hole.lineTo(.035, .36).lineTo(.15, .29).lineTo(.145, .742)
  hole.lineTo(-.25, .53).lineTo(-.125, .46).lineTo(-.58, -.31)
  hole.closePath()
  mark.holes.push(hole)
  return new ExtrudeGeometry(mark, {
    depth: .065, bevelSegments: 3, bevelSize: .009, bevelThickness: .012, curveSegments: 36,
  })
}

export function disposeRig(root: Object3D) {
  const resources = new Set<{ dispose(): void }>()
  root.traverse(object => {
    if (!(object instanceof Mesh || object instanceof Line)) return
    if (object instanceof InstancedMesh) resources.add(object)
    resources.add(object.geometry)
    resources.add(object.material)
    if (object.material.matcap) resources.add(object.material.matcap)
    if (object.material.map) resources.add(object.material.map)
  })
  for (const resource of resources) resource.dispose()
}
