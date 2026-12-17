"""Build a front-biased SUPALOVE bottle from the owner's photograph in an isolated Blender process."""
import json
import math
import struct
from array import array
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'src/assets/supalove.png'
OUT = ROOT / '_note/3d'
GLB = ROOT / 'public/models/supalove.glb'
assert SOURCE.is_file()
OUT.mkdir(parents=True, exist_ok=True)
GLB.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.render.resolution_x = 740
scene.render.resolution_y = 900
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.view_settings.view_transform = 'Standard'

photo = bpy.data.images.load(str(SOURCE), check_existing=False)
assert tuple(photo.size) == (736, 1317), 'Photo crop must be checked again if source changes'
# Front label remains photographic: crop only, no generated lettering or trademark redraw.
x0, y0, x1, y1 = 41, 540, 695, 1180
w, h = x1 - x0, y1 - y0
pixels = array('f', [0]) * (736 * 1317 * 4)
photo.pixels.foreach_get(pixels)
crop = array('f')
for image_y in range(1317 - y1, 1317 - y0):
    start = (image_y * 736 + x0) * 4
    crop.extend(pixels[start:start + w * 4])
image = bpy.data.images.new('SUPALOVE original front label', width=w, height=h, alpha=True)
image.pixels.foreach_set(crop)
image.filepath_raw = str(OUT / 'supalove-label.png')
image.file_format = 'PNG'
image.save()
image.pack()
del pixels, crop


def material(name, rgba, roughness):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgba, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*rgba, 1)
    bsdf.inputs['Roughness'].default_value = roughness
    return mat

milk = material('Chocolate almond milk', (0.31, 0.16, 0.115), 0.33)
white = material('White ribbed cap', (0.88, 0.87, 0.83), 0.48)
label_mat = material('Original photo label', (1, 1, 1), 0.7)
node = label_mat.node_tree.nodes.new('ShaderNodeTexImage')
node.image = image
label_mat.node_tree.links.new(node.outputs['Color'], label_mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'])

# Silhouette sampled by eye against front photograph; hidden sides/back are estimates.
profile = [(0, 0.07), (.42, .07), (.79, .12), (1.04, .25), (1.19, .44),
           (1.27, .68), (1.3, 1.00), (1.3, 2.73), (1.28, 2.98),
           (1.2, 3.37), (1.08, 3.65), (.91, 3.90), (.63, 4.14),
           (.48, 4.24), (.46, 4.34), (.48, 4.42), (0, 4.42)]
segments = 96
verts = [(r * math.cos(t * math.tau / segments), r * math.sin(t * math.tau / segments), z)
         for r, z in profile for t in range(segments)]
faces = [(j * segments + i, j * segments + (i + 1) % segments,
          (j + 1) * segments + (i + 1) % segments, (j + 1) * segments + i)
         for j in range(len(profile) - 1) for i in range(segments)]
faces.extend([tuple(reversed(tuple(range(segments)))),
              tuple((len(profile) - 1) * segments + i for i in range(segments))])
mesh = bpy.data.meshes.new('Bottle geometry')
mesh.from_pydata(verts, [], faces)
mesh.update()
bottle = bpy.data.objects.new('Bottle', mesh)
scene.collection.objects.link(bottle)
bottle.data.materials.append(milk)
for polygon in bottle.data.polygons:
    polygon.use_smooth = True

# Separate cap with shallow radial flutes, white collar, and readable proportions.
cap_profile = [(.48, 4.38), (.54, 4.40), (.55, 4.46), (.55, 4.51),
               (.54, 4.54), (.54, 4.89), (.52, 4.94), (0, 4.94)]
cap_segments = 256
verts = []
for radius, height in cap_profile:
    for i in range(cap_segments):
        angle = i * math.tau / cap_segments
        flute = .012 * math.cos(angle * 64) if height > 4.54 and radius else 0
        verts.append(((radius + flute) * math.cos(angle), (radius + flute) * math.sin(angle), height))
mesh = bpy.data.meshes.new('Cap geometry')
mesh.from_pydata(verts, [], [(j * cap_segments + i, j * cap_segments + (i + 1) % cap_segments,
                               (j + 1) * cap_segments + (i + 1) % cap_segments, (j + 1) * cap_segments + i)
                              for j in range(len(cap_profile) - 1) for i in range(cap_segments)] +
                     [tuple((len(cap_profile) - 1) * cap_segments + i for i in range(cap_segments))])
mesh.update()
cap = bpy.data.objects.new('Cap', mesh)
scene.collection.objects.link(cap)
cap.data.materials.append(white)
for polygon in cap.data.polygons:
    polygon.use_smooth = True

# Front-facing curved photographic panel, deliberately never shown from behind.
cols, rows = 64, 16
vertices = []
uvs = []
for row in range(rows + 1):
    v = row / rows
    z = .57 + v * 2.36
    for col in range(cols + 1):
        u = col / cols
        theta = (u - .5) * 2.78
        radius = 1.309
        vertices.append((radius * math.sin(theta), -radius * math.cos(theta), z))
        uvs.append((u, v))
quads = [(row * (cols + 1) + col, row * (cols + 1) + col + 1,
          (row + 1) * (cols + 1) + col + 1, (row + 1) * (cols + 1) + col)
         for row in range(rows) for col in range(cols)]
mesh = bpy.data.meshes.new('Label geometry')
mesh.from_pydata(vertices, [], quads)
mesh.update()
uv_layer = mesh.uv_layers.new(name='Original front crop')
for polygon in mesh.polygons:
    for loop_index in polygon.loop_indices:
        uv_layer.data[loop_index].uv = uvs[mesh.loops[loop_index].vertex_index]
label = bpy.data.objects.new('Label', mesh)
scene.collection.objects.link(label)
label.data.materials.append(label_mat)
for polygon in label.data.polygons:
    polygon.use_smooth = True

# Export only product meshes. The render scene stays separate from any user scene.
bpy.ops.object.select_all(action='DESELECT')
for obj in (bottle, cap, label):
    obj.select_set(True)
bpy.context.view_layer.objects.active = bottle
bpy.ops.export_scene.gltf(filepath=str(GLB), export_format='GLB', use_selection=True)
raw = GLB.read_bytes()
assert raw[:4] == b'glTF' and struct.unpack_from('<II', raw, 4) == (2, len(raw))
chunk_length, chunk_type = struct.unpack_from('<I4s', raw, 12)
assert chunk_type == b'JSON'
gltf = json.loads(raw[20:20 + chunk_length])
assert {n['name'] for n in gltf['nodes']} >= {'Bottle', 'Cap', 'Label'}
assert all(any(p['attributes'].get('POSITION') is not None for p in mesh['primitives']) for mesh in gltf['meshes'])
assert gltf.get('images') and all('bufferView' in i for i in gltf['images'])

# Re-import exported GLB in a fresh empty scene; neither verification nor render touches user files.
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(GLB))
assert {o.name for o in bpy.context.scene.objects if o.type == 'MESH'} >= {'Bottle', 'Cap', 'Label'}

scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 48
scene.render.resolution_x, scene.render.resolution_y = 740, 900
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.view_settings.view_transform = 'Standard'
world = bpy.data.worlds.new('Neutral studio')
world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Strength'].default_value = .6
scene.world = world

def area(name, location, energy, size):
    data = bpy.data.lights.new(name, 'AREA')
    data.energy = energy
    data.shape = 'DISK'
    data.size = size
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector((0, 0, 2.5)) - obj.location).to_track_quat('-Z', 'Y').to_euler()

area('Front softbox', (0, -5, 8), 700, 6)
area('Lower fill', (0, -6, 1), 350, 5)
area('Side rim', (4, 1, 6), 550, 4)
cam_data = bpy.data.cameras.new('Product camera')
cam_data.type = 'ORTHO'
cam_data.ortho_scale = 5.25
cam = bpy.data.objects.new('Product camera', cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

def render(path, x):
    cam.location = (x, -11, 2.48)
    cam.rotation_euler = (Vector((0, 0, 2.48)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = str(path)
    scene.render.image_settings.file_format = 'PNG'
    bpy.ops.render.render(write_still=True)

bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / 'supalove.blend'))
render(OUT / 'supalove-front.png', 0)
render(OUT / 'supalove-angle.png', 2.15)
render(ROOT / 'src/assets/supalove-fallback.png', 0)
print('SUPALOVE_EXPORT_OK', len(raw), [n['name'] for n in gltf['nodes']])
