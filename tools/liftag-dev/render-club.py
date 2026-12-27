"""Render River Club from the site's own gym models and original geometry.

Run from the repository root with Blender 5, in background mode. Arguments
after -- are the external output folder, width, sample count and view names.
Only the resulting optimized WebP images belong in the site.
"""
from pathlib import Path
import math
import random
import sys

import bpy
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

args = sys.argv[sys.argv.index('--') + 1:]
out = Path(args[0])
out.mkdir(exist_ok=True, parents=True)
width = int(args[1])
samples = int(args[2])
views = args[3:] or ['club']
assets = Path(__file__).resolve().parents[2] / 'new_app' / 'public' / 'assets' / 'gym3d'
rng = random.Random(1018)
pi = math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
objects = scene.collection.objects
scene.render.engine = 'CYCLES'
scene.cycles.samples = samples
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.cycles.transparent_max_bounces = 14
scene.cycles.diffuse_bounces = 3
scene.cycles.glossy_bounces = 3
scene.cycles.sample_clamp_indirect = 4
scene.render.film_transparent = True
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = -.21
scene.world = bpy.data.worlds.new('Studio')
scene.world.use_nodes = True
scene.world.node_tree.nodes.get('Background').inputs[0].default_value = (.13, .148, .169, 1)
prefs = bpy.context.preferences.addons['cycles'].preferences
if 'CUDA' in sys.argv:
    prefs.compute_device_type = 'CUDA'
    prefs.refresh_devices()
    for device in prefs.devices:
        device.use = device.type == 'CUDA'
    scene.cycles.device = 'GPU'


def paint(name, rgb, rough=.42, metal=0, glow=0, grain=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    node = tree.nodes.get('Principled BSDF')
    node.inputs['Base Color'].default_value = (*rgb, 1)
    node.inputs['Metallic'].default_value = metal
    node.inputs['Roughness'].default_value = rough
    if glow:
        node.inputs['Emission Color'].default_value = (*rgb, 1)
        node.inputs['Emission Strength'].default_value = glow
    if grain:
        texture = tree.nodes.new('ShaderNodeTexNoise')
        texture.inputs['Scale'].default_value = grain
        texture.inputs['Detail'].default_value = 4
        tex = tree.nodes.new('ShaderNodeTexCoord')
        tree.links.new(tex.outputs['Object'], texture.inputs['Vector'])
        bump = tree.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = .32
        bump.inputs['Distance'].default_value = .025
        tree.links.new(texture.outputs['Fac'], bump.inputs['Height'])
        tree.links.new(bump.outputs['Normal'], node.inputs['Normal'])
    return m


def glazing():
    m = paint('Low iron glass', (.26, .32, .34), .08, .68)
    tree = m.node_tree
    bs = tree.nodes.get('Principled BSDF')
    trans = tree.nodes.new('ShaderNodeBsdfTransparent')
    mix = tree.nodes.new('ShaderNodeMixShader')
    mix.inputs[0].default_value = .18
    tree.links.new(trans.outputs[0], mix.inputs[1])
    tree.links.new(bs.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], tree.nodes.get('Material Output').inputs[0])
    return m


graphite = paint('Powder coat', (.026, .03, .035), .31, .68)
carbon = paint('Graphite', (.055, .061, .067), .37, .7, grain=26)
ink = paint('Recess', (.008, .01, .012), .55)
rubber = [paint('EPDM', (v, v * 1.08, v * 1.13), .65, grain=40) for v in (.029, .031, .035)]
concrete = paint('Cast concrete', (.16, .168, .17), .56, grain=9)
slate = paint('Slate', (.082, .09, .09), .45, grain=12)
metal = paint('Aluminium', (.48, .505, .53), .26, .88)
gunmetal = paint('Brushed steel', (.23, .257, .273), .3, .84)
chalk = paint('Ivory', (.78, .79, .755), .36)
wood = [paint('Oiled ash', (.39 * v, .255 * v, .151 * v), .51, grain=23) for v in (.77, .87, .92, 1, 1.1)]
felt = paint('Upholstery', (.024, .027, .028), .57, grain=30)
mirror = paint('Smoke mirror', (.195, .21, .22), .103, .96)
screen = paint('Panel', (.008, .013, .018), .22)
lime = paint('Track', (.54, .91, .001), .34, .1, .2)
green = paint('Signal', (.48, 1, .002), .31, .04, 2.5)
white = paint('Light', (.985, .96, .91), .27, .08, 7)
window = paint('Sky', (.5, .61, .748), .3, 0, 2.2)
glass = glazing()


def mesh_obj(data, pos, mat):
    ob = bpy.data.objects.new(mat.name, data)
    objects.link(ob)
    ob.location = pos
    if len(data.materials) == 0:
        data.materials.append(mat)
    return ob


def bevel(obj, rad):
    if rad:
        b = obj.modifiers.new('Machined edges', 'BEVEL')
        b.segments = 3
        b.width = rad
        b.harden_normals = True
        obj.modifiers.new('Weighted normals', 'WEIGHTED_NORMAL')
    return obj


def box(x, y, z, w, d, h, m, rad=0, tilt=0):
    mesh = bpy.data.meshes.new(m.name)
    mesh.from_pydata([(i*w/2, j*d/2, k*h/2) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)], [],
                     [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1),
                      (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])
    ob = mesh_obj(mesh, (x, y, z), m)
    ob.rotation_euler.z = tilt
    return bevel(ob, rad)


cylinders = {}


def rod(p1, p2, radius, m, sides=24):
    a, b = Vector(p1), Vector(p2)
    delta = b-a
    key = (round(delta.length, 5), radius, m, sides)
    if key not in cylinders:
        mesh = bpy.data.meshes.new(m.name)
        verts = [(math.cos(2*pi*i/sides)*radius, math.sin(2*pi*i/sides)*radius, z)
                 for z in (-delta.length/2, delta.length/2) for i in range(sides)]
        quads = [(i, (i+1) % sides, (i+1) % sides + sides, i+sides) for i in range(sides)]
        mesh.from_pydata(verts, [], [*quads, tuple(reversed(range(sides))), tuple(range(sides, sides*2))])
        for poly in mesh.polygons[:sides]:
            poly.use_smooth = True
        cylinders[key] = mesh
    ob = mesh_obj(cylinders[key], (a + b) / 2, m)
    ob.rotation_euler = delta.to_track_quat('Z', 'Y').to_euler()
    return ob


def label(text, p, size, m, orientation=(pi/2, 0, 0), depth=.005):
    data = bpy.data.curves.new('Sign', 'FONT')
    data.body = text
    data.align_x = 'CENTER'
    data.align_y = 'CENTER'
    data.size = size
    data.space_character = 1.1
    data.extrude = depth
    ob = mesh_obj(data, p, m)
    ob.rotation_euler = orientation
    return ob


def area(pos, target, power, size, rgb=(1, 1, 1), height=None):
    data = bpy.data.lights.new('Softbox', 'AREA')
    data.energy = power
    data.size = size
    if height:
        data.shape = 'RECTANGLE'
        data.size_y = height
    data.color = rgb
    lamp = bpy.data.objects.new('Softbox', data)
    objects.link(lamp)
    lamp.location = pos
    lamp.rotation_euler = (Vector(target)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()


equipment = {}


def machine(path, x, y, angle, scale=1):
    if path not in equipment:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(assets/(path+'.glb')))
        obj = next(o for o in bpy.data.objects if o not in before and o.type == 'MESH')
        mesh = obj.data
        mesh.transform(obj.matrix_world)
        bpy.data.objects.remove(obj, do_unlink=True)
        for i, mat in enumerate(mesh.materials):
            name = mat.name.lower()
            if 'leather' in name or 'pad' in name:
                mesh.materials[i] = felt
            elif 'steel' in name or 'brushed' in name:
                mesh.materials[i] = gunmetal
            elif 'detail' in name:
                mesh.materials[i] = metal
            else:
                mesh.materials[i] = carbon if i % 2 == 0 else graphite
        coords = [v.co for v in mesh.vertices]
        low, high = [Vector([fn(v[i] for v in coords) for i in range(3)]) for fn in (min, max)]
        origin = (low+high)*.5
        origin.z = low.z
        mesh.transform(Matrix.Translation(-origin))
        equipment[path] = mesh
    ob = bpy.data.objects.new(path, equipment[path])
    objects.link(ob)
    ob.location = x, y, .01
    ob.rotation_euler.z = angle
    ob.scale = (scale,)*3

# Structural cutaway. Dimensions are metres. The three front edges of the
# foundation have a shadow gap that stays legible at phone scale.
box(0, 0, -.54, 15.15, 11.6, .32, graphite, .082)
box(0, 0, -.352, 15.02, 11.5, .15, ink, .038)
box(.07, -5.763, -.355, 14.72, .03, .019, gunmetal)
box(7.514, 0, -.355, .03, 11.24, .019, gunmetal)
box(0, 0, -.245, 15.27, 11.74, .16, carbon, .044)
box(0, 0, -.126, 15.2, 11.68, .15, gunmetal, .026)
box(0, 0, -.055, 15.12, 11.6, .085, ink)
for i in range(15):
    for j in range(12):
        box(i-7, (j-5.5)*.95, -.025, .996, .946, .05, rng.choice(rubber), .004)
for x in (-7.54, 7.54):
    box(x, 0, -.018, .095, 11.55, .058, graphite, .009)
for y in (-5.75, 5.75):
    box(0, y, -.018, 15.12, .09, .058, graphite, .009)
for x in (-6.8, -4.1, 0, 4.1, 6.8):
    box(x, -5.81, -.12, .22, .025, .09, gunmetal, .015)
    for dx in (-.067, .067):
        rod((x+dx, -5.82, -.12), (x+dx, -5.836, -.12), .016, graphite, 8)

# Rear concrete shell, service rails, conduits, industrial daylight wall.
box(0, 5.63, 1.97, 15.2, .28, 4.0, graphite, .03)
for i in range(10):
    x = -6.75+1.5*i
    box(x, 5.475, 1.94, 1.491, .07, 3.88, slate if i > 5 else concrete, .009)
    for dx in (-.6, .6):
        for z in (.19, 3.68):
            rod((x+dx, 5.425, z), (x+dx, 5.47, z), .025, carbon)
box(-7.42, 0, .48, .25, 11.52, .97, carbon, .026)
box(-7.41, 0, 3.78, .28, 11.52, .38, graphite, .02)
box(-7.38, 0, 1, .34, 11.5, .12, gunmetal, .015)
box(-7.52, -.08, 2.28, .01, 11.35, 2.68, window)
for i in range(13):
    y = -5.7+i*.94
    if i % 4 == 0:
        box(-7.28, y, 1.98, .36, .18, 3.96, graphite, .016)
        box(-7.07, y, 1.95, .04, .27, 3.89, carbon, .007)
    else:
        box(-7.395, y, 2.29, .146, .057, 2.7, graphite, .007)
for z in (2.03, 3.1, 3.56):
    box(-7.4, -.04, z, .1, 11.37, .064, graphite, .008)
for x in (-7.2, -3.0, 1.35, 7.4):
    box(x, 5.39, 1.95, .184, .29, 3.94, graphite, .019)
    box(x, 5.228, 1.9, .257, .056, 3.8, gunmetal, .009)
for z, r in [(3.67, .105), (3.4, .037)]:
    rod((-7.03, 5.05, z), (7.5, 5.05, z), r, gunmetal)
    for i in range(-5, 6):
        x = i*1.27
        rod((x-.028, 5.05, z), (x+.028, 5.05, z), r+.011, graphite)
box(.02, 5.61, 3.978, 15.3, .4, .08, gunmetal, .01)
box(-7.42, 0, 3.978, .35, 11.65, .08, gunmetal, .01)
for y in (-4.2, -.55, 3.56):
    rod((-7.12, y, 3.94), (-3.82, y, 3.94), .024, graphite)
    for x in (-6.2, -4.1):
        rod((x, y, 3.94), (x, y, 3.64), .01, metal)
    box(-5.32, y, 3.62, 3.34, .131, .094, carbon, .016)
    box(-5.32, y, 3.565, 3.3, .102, .028, white, .008)
for x in (-5.05, -.94):
    box(x, 5.3, 1.48, 3.75, .071, 2.64, graphite, .02)
    box(x, 5.25, 1.51, 3.69, .05, 2.51, mirror, .01)
    box(x, 5.2, 2.83, 3.78, .095, .034, white)
    box(x, 5.2, .19, 3.78, .081, .049, green)

# A pair of squat stations with individual plates and locking collars.
def rack(x, y):
    box(x, y-.5, .043, 2.8, 2.67, .084, ink, .02)
    box(x, y-.5, .088, 1.36, 2.54, .02, wood[1])
    for dx in (-.805, .805):
        box(x+dx, y-.5, .091, .022, 2.5, .014, lime)
    for side in (-1, 1):
        dx = x+side*.68
        box(dx, y, .16, .155, 1.56, .125, carbon, .02)
        for offset in (-.42, .42):
            box(dx, y+offset, 1.3, .103, .11, 2.41, graphite, .009)
            box(dx, y+offset, 2.49, .113, .125, .043, lime, .004)
            if offset < 0:
                for k in range(16):
                    z = .5+.105*k
                    rod((dx, y-.481, z), (dx, y-.469, z), .016, gunmetal, 8)
        box(dx, y, 2.32, .114, 1.0, .116, graphite, .011)
        box(dx, y-.57, 1.36, .092, .21, .076, gunmetal, .007)
        box(dx, y-.39, .87, .1, 1.11, .069, carbon, .01)
        for height in (.5, 1.17, 1.78):
            rod((dx, y+.42, height), (dx+side*.4, y+.42, height), .033, metal)
            for k in range(3):
                off = dx+side*(.119+.067*k)
                rod((off, y+.42, height), (off+side*.061, y+.42, height), .221, graphite if k != 1 else gunmetal)
        for k in range(3):
            off = dx+side*(.218+.064*k)
            rod((off, y-.59, 1.42), (off+side*.058, y-.59, 1.42), .238, graphite if k != 1 else gunmetal)
        rod((dx+side*.42, y-.59, 1.42), (dx+side*.47, y-.59, 1.42), .058, lime)
    rod((x-1.25, y-.59, 1.42), (x+1.25, y-.59, 1.42), .028, metal)
    for off in (-.42, .42):
        rod((x-.68, y+off, 2.365), (x+.68, y+off, 2.365), .036, gunmetal)
    box(x, y+.42, .21, 1.45, .11, .12, graphite, .02)
    box(x, y+.42, 2.2, 1.45, .09, .15, graphite, .015)


rack(-5.03, 3.79)
rack(-1.28, 3.79)
for y in (-4.71, -3.41, -2.11):
    machine('equipment/treadmill', -5.68, y, pi, 1.07)
    box(-5.43, y, .207, 1.58, .565, .077, ink, .023)
    box(-4.65, y, .218, .075, .632, .026, gunmetal, .006)
    for sign in (-1, 1):
        box(-5.46, y+.345*sign, .221, 1.66, .05, .033, carbon, .009)
for y in (-.85, .18, 1.21):
    machine('discovery/indoor-bike', -5.65, y, pi, 1.07)
machine('hero-machine', -2.91, .79, pi/2)
machine('discovery/plate-loaded-chest-press', -.52, .86, 0, .93)
for x in (-3.07, -.76):
    machine('discovery/adjustable-bench', x, -3.41, pi*.48, 1.13)
# Two tiers of knurled dumbbells on the cutaway side.
for x in (-3.99, -2.21, -.45):
    box(x, -5.02, .44, .083, .41, .83, carbon, .014)
    box(x, -5, .085, .12, .75, .095, graphite, .009)
for tier in range(2):
    y = -4.88-.23*tier
    z = .4+.45*tier
    box(-2.2, y, z-.12, 3.97, .355, .064, gunmetal, .011)
    for i in range(12):
        x = -3.96+.32*i
        r = .134-.003*i-.026*tier
        rod((x, y-.21, z), (x, y+.21, z), .025, metal)
        for sign in (-1, 1):
            rod((x, y+.1*sign, z), (x, y+.222*sign, z), r, graphite, 10)
            rod((x, y+.224*sign, z), (x, y+.229*sign, z), r*.64, gunmetal, 10)

# Glazed studio. The strength class layout on the site follows these rows.
for j in range(28):
    box(4.44, -.388+.209*j, -.002, 6.03, .207, .03, rng.choice(wood), .003)
for i in range(43):
    x = 1.64 + .133*i
    box(x, 5.34, 1.59, .092, .19, 3.19, wood[i % 3], .012)
box(4.49, 5.17, 1.77, 5.47, .18, 2.37, carbon, .031)
box(4.49, 5.06, 1.78, 5.33, .05, 2.21, mirror)
box(4.49, 5.03, 2.95, 5.39, .061, .041, white)
for i in range(4):
    x = 2.46+i*1.35
    for j in range(3):
        y = 3.97-1.667*j
        box(x, y, .039, .816, 1.421, .05, rubber[1], .023)
        box(x, y+.149, .151, .457, .93, .229, ink, .071)
        box(x, y+.149, .296, .542, 1.102, .129, graphite, .058)
        box(x, y+.149, .356, .471, 1.013, .048, felt, .023)
        for side in (-1, 1):
            box(x, y+.149+.386*side, .126, .458, .061, .148, gunmetal, .017)
            dx = x+side*.396
            rod((dx, y-.194, .15), (dx, y+.184, .15), .023, metal)
            for off in (-.172, .166):
                rod((dx, y+off-.061, .166), (dx, y+off+.061, .166), .114, graphite, 8)
        m = lime if j == 2 and i == 3 else chalk
        label(str(1+j*4+i).zfill(2), (x, y-.524, .067), .174, m, (0, 0, 0), .001)
        box(x, y-.658, .065, .44, .021, .009, m)
box(1.38, 2.4, 1.53, .028, 5.95, 3.06, glass)
for y in (5.13, 3.37, 1.61, -.49):
    box(1.38, y, 1.58, .08, .08, 3.16, graphite, .009)
for z in (.057, 3.13):
    box(1.38, 2.4, z, .122, 5.95, .103, graphite, .008)
for x in (2.54, 4.07, 5.59, 7.16):
    box(x, -.48, 1.54, .062, .08, 3.08, graphite, .005)
box(4.86, -.48, 1.54, 4.65, .025, 3.06, glass)
box(4.27, -.48, 3.1, 5.94, .141, .124, graphite, .016)
box(4.85, -.48, .053, 4.7, .13, .087, graphite)
box(4.85, -.498, 1.08, 4.67, .012, .032, chalk)
for x in (2.49, 4.87, 7.07):
    for y in (.22, 4.62):
        rod((x, y, 3.18), (x, y, 3.7), .009, metal)
    box(x, 2.49, 3.62, .097, 4.98, .078, graphite, .009)
    box(x, 2.49, 3.575, .077, 4.98, .041, white, .008)
for y in (.22, 4.64):
    box(4.42, y, 3.71, 5.89, .044, .049, gunmetal, .009)
box(3.41, -.57, 2.84, 1.86, .125, .41, ink, .016)
label('STUDIO  01', (3.41, -.647, 2.842), .236, chalk)

# Warm reception and access. Wide fins on the front face catch the rim.
box(1.82, -3.69, .525, 3.47, .775, 1.06, graphite, .056)
box(1.82, -3.67, 1.09, 3.59, .909, .106, wood[1], .026)
for i in range(46):
    box(.16+.0735*i, -4.11, .566, .044, .09, .851, carbon, .006)
box(1.82, -4.139, .123, 3.4, .061, .047, green, .005)
box(1.82, -4.15, .601, 2.4, .057, .482, graphite, .01)
label('RIVER CLUB', (1.82, -4.191, .612), .286, chalk)
for x in (1, 2.64):
    rod((x, -3.65, 1.14), (x, -3.65, 1.5), .035, metal)
    box(x, -3.65, 1.15, .32, .25, .022, metal, .01)
    box(x, -3.66, 1.545, .66, .055, .39, graphite, .02)
    box(x, -3.692, 1.545, .626, .017, .351, screen, .007)
    for k in range(7):
        tall = (.027, .046, .032, .075, .11, .073, .086)[k]
        box(x-.113+k*.037, -3.703, 1.539+tall/2, .029, .005, tall, lime)
    for k in range(3):
        box(x, -3.704, 1.492-.022*k, .267, .005, .006, metal)
    box(x, -3.625, 1.545, .601, .018, .34, screen, .007)
    box(x, -3.4, 1.15, .44, .127, .018, ink, .006)
    box(x+.427, -3.84, 1.188, .159, .218, .076, ink, .015)
    box(x+.427, -3.84, 1.23, .125, .014, .011, green)
for i in range(3):
    x = 4.29+1.341*i
    box(x, -3.2, .073, .394, 1.872, .137, graphite, .046)
    box(x, -3.2, .61, .304, 1.712, 1.107, gunmetal, .084)
    box(x, -3.2, 1.131, .338, 1.765, .136, graphite, .055)
    box(x, -3.2, 1.204, .277, 1.583, .017, screen, .009)
    box(x, -3.2, 1.216, .035, .831, .01, green)
    box(x, -3.85, 1.216, .145, .146, .015, chalk, .003)
    box(x, -4.059, .672, .033, .02, .794, green, .005)
    for dx in (-.11, .11):
        box(x+dx, -4.048, .612, .032, .027, .996, carbon, .013)
    if i < 2:
        for pivot, sign in ((x+.157, 1), (x+1.184, -1)):
            rod((pivot, -3.2, .16), (pivot, -3.2, 1.114), .039, graphite)
            box(pivot+.243*sign, -3.2, .667, .48, .03, .863, glass, .011)
            box(pivot+.243*sign, -3.2, 1.096, .48, .022, .019, chalk)
            box(pivot+.477*sign, -3.2, .667, .017, .024, .848, metal)
        for side in (-1, 1):
            box(x+.67+side*.116, -4.85, .013, .341, .074, .008, lime, tilt=-side*.78)
for x in (3.765, 7.432):
    box(x, -3.27, .015, .068, 4.79, .012, lime)
box(1.02, -.89, .012, 5.56, .059, .01, lime)
box(-1.765, -1.414, .012, .058, 1.105, .01, lime)
box(-.281, -1.956, .012, 3.024, .055, .01, lime)
box(1.224, -2.251, .012, .059, .64, .011, lime)
# Deep green plants for physical scale and softer contours.
leaves = [paint('Olive leaf', rgb, .45) for rgb in ((.1, .14, .035), (.053, .111, .049), (.158, .224, .056))]


def plant(x, y, scale):
    def pt(dx, dy, z):
        return x+dx*scale, y+dy*scale, z*scale
    rod(pt(0, 0, .02), pt(0, 0, .57), .294*scale, carbon, 32)
    rod(pt(0, 0, .57), pt(0, 0, .578), .268*scale, ink)
    for i in range(23):
        angle = rng.uniform(0, 2*pi)
        length = rng.uniform(.26, .65)
        height = rng.uniform(.93, 1.71)
        dx, dy = math.sin(angle), math.cos(angle)
        rod(pt(0, 0, .49), pt(dx*length*.28, dy*length*.28, height*.71), .01, leaves[0], 5)
        verts = []
        for j in range(11):
            a = j/10
            for k in (-1, 0, 1):
                s = k*math.sin(pi*a)*.099
                t = length*(.28+.72*a)
                verts.append(pt(t*dx+s*dy, t*dy-s*dx, height*(.71+.28*math.sin(a*2.35))+abs(s)*.47))
        data = bpy.data.meshes.new('Palm')
        data.from_pydata(verts, [], [(i, i+1, i+4, i+3) for i in range(30) if i % 3 != 2])
        mesh_obj(data, (0, 0, 0), rng.choice(leaves))


plant(-.03, -2.67, 1.33)
plant(7.042, -1.19, 1.24)
plant(-6.928, .742, .87)
# Light from the tall windows, cool overhead box and warm studio lighting.
area((-6.96, -.4, 2.97), (1, 1, .3), 1990, 6.97, (.78, .876, 1), 2.59)
area((-6.7, -4.15, 3.28), (-1.6, -.15, 0), 550, 1.87, (.85, .91, 1), .78)
area((4.15, 4.7, 3.17), (4.38, 2.97, 0), 230, 4.89, (1, .81, .59), .15)
area((-2.5, 2.85, 7.11), (-2.67, 2.73, 1), 914, 5.85, (.91, .926, 1), 1.67)
area((4.36, 2.64, 5.71), (4.28, 2.25, 0), 538, 4.1, (1, .881, .755), 2.5)
area((10, 4.9, 6.5), (0, 1, 1), 2020, 4.86, (1, .952, .9))
area((-1.87, -7, 7.3), (2, -3.2, .37), 860, 4.15, (.958, .972, 1), 3.6)
area((1.9, -4.36, .144), (1.93, -4.8, .027), 31, 3.39, (.55, 1, .018), .066)
for e in (4.3, 5.63, 6.96):
    area((e, -4.11, .4), (e, -4.47, .1), 3.2, .117, (.55, 1, .018))
area((6.24, -4.27, 4.21), (4.71, -3.86, .66), 262, 2.4, (.85, .9, 1), 1.65)

bpy.ops.object.camera_add()
camera = bpy.context.object
scene.camera = camera
points = [('desk', (1.54, -3.69, 1.5)), ('entry', (5.031, -3.66, 1.12)),
          ('studio', (5.82, 2.02, 1.17)), ('floor', (-3.81, 1.94, 1.26))]
shots = {
    'club': ((16.6, -21.2, 17.85), (0, 0, 1.505), 22.05, .748),
    'entry': ((9.4, -9.56, 4.44), (5.163, -3.152, .89), 53, .785),
    'desk': ((4.8, -9.1, 3.41), (1.9, -3.7, 1.21), 53, .785),
    'studio': ((8.68, .01, 2.38), (4.9, 1.89, .57), 35, .785),
    'floor': ((.7, -2.25, 2.7), (-3.464, 3.18, 1.12), 36, .785),
    'plan': ((0, 0, 22), (0, 0, 0), 16.66, .748),
}
for name in views:
    if name == 'orbit':
        # Sixteen camera poses between the two orthographic plates. Pitch
        # and yaw move together. Fit the plinth while it crosses the frame.
        camera.data.type = 'ORTHO'
        scene.render.resolution_x = width
        scene.render.resolution_y = round(width*.748)
        scene.render.use_persistent_data = True
        for i in range(1, 17):
            step = i/17
            yaw = math.atan2(16.6, 21.2)*(1-step)
            pitch = math.atan2(math.hypot(16.6, 21.2), 17.85-1.505)*(1-step)
            frame = (15.27*math.sin(yaw) + 11.74*math.cos(yaw))*math.cos(pitch) + 4.7*math.sin(pitch)
            # The top plate occupies 83% of the viewport, anchored at 78%
            # from the top. Match that composition without a cut on arrival.
            camera.data.ortho_scale = frame/.748 + .965 + 2.75*(1-step)**6 + 3.41*step**4
            camera.rotation_euler = (pitch, 0, yaw)
            offset = .0476 * .748 * camera.data.ortho_scale * step**4
            camera.location = Vector((0, 0, 1.505)) + camera.rotation_euler.to_matrix() @ Vector((0, offset, 32))
            scene.render.filepath = str(out/f'view-{i:02}.png')
            bpy.ops.render.render(write_still=True)
        continue
    if name not in shots:
        continue
    pos, target, lens, aspect = shots[name]
    span = width if name == 'club' else min(1360, width)
    scene.render.resolution_x = span
    scene.render.resolution_y = round(span*aspect)
    camera.data.type = 'ORTHO' if name in ('club', 'plan') else 'PERSP'
    camera.data.ortho_scale = lens
    camera.data.lens = lens
    camera.location = pos
    camera.rotation_euler = (Vector(target)-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.view_layer.update()
    for title, xyz in points:
        co = world_to_camera_view(scene, camera, Vector(xyz))
        print('PIN', name, title, round(co.x*100, 2), round((1-co.y)*100, 2))
    scene.render.filepath = str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)
