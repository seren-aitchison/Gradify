# Build the Z-Anatomy muscle layer for anatomy-male: the artist-cleaned individual muscles of Z-Anatomy
# (github.com/Z-Anatomy/Models-of-human-anatomy, CC BY-SA 4.0), merged into the same 41 catalog keys the standard
# model uses, fitted into the same body frame (metres, Y up, facing +z), welded, subdivided once (Catmull-Clark)
# and shaded smooth. Run by scripts/build-anatomy-zmuscles.sh.
#
#   python build-muscles.py <Startup.blend> <current anatomy-male.glb> <out.glb> [report.json]
import bpy, bmesh, sys, json, struct, re, os
from mathutils import Vector, Matrix

SRC, CURRENT, OUT = sys.argv[-3:] if not sys.argv[-1].endswith(".json") else sys.argv[-4:-1]
REPORT = sys.argv[-1] if sys.argv[-1].endswith(".json") else None

# key (without _l/_r when sided) -> regex on the Z-Anatomy name with its .l/.r/.g suffix removed
G = {
    "abdominal_muscles": r"linea alba|rectus abdominis|external abdominal oblique|internal abdominal oblique|transversus abdominis|pyramidalis",
    "back_muscles": r"latissimus dorsi|rhomboid|serratus posterior|iliocostalis (lumborum|thoracis|colli)|longissimus (thoracis|colli|capitis)|spinalis|multifidus|semispinalis|splenius|quadratus lumborum|interspinales|rotatores|intertransversarii|levator scapulae|obliquus (superior|inferior) capitis|rectus posterior|rectus lateralis capitis|rectus anterior capitis",
    "calf": r"gastrocnemius|soleus|plantaris|popliteus|calcaneal tendon",
    "chest_muscles": r"pectoralis major|pectoralis minor|subclavius|serratus anterior",
    "deltoid": r"part of deltoid",
    "diaphragm": r"^diaphragm$",
    "foot_muscles": r"of foot$|plantar aponeurosis|plantar interossei|(abductor|flexor|extensor) hallucis (?!longus)|abductor hallucis|flexor digitorum brevis|extensor digitorum brevis|quadratus plantae|hallucis brevis|adductor hallucis",
    "forearm_muscles": r"extensor carpi|extensor digit(orum$|i minimi)|extensor indicis|extensor pollicis|abductor pollicis longus|flexor carpi|flexor digitorum (superficialis|profundus)|humero-ulnar|radial head of flexor|flexor pollicis longus|palmaris longus|pronator|supinator|brachioradialis|anconeus|ulnar head of|humeral head of",
    "gluteal": r"gluteus|piriformis muscle|gemellus|obturator (internus|externus)|quadratus femoris|tensor fasciae latae",
    "hamstrings": r"biceps femoris|semimembranosus muscle|semitendinosus",
    "hand_muscles": r"of hand$|palmar aponeurosis|abductor pollicis brevis|opponens pollicis|flexor pollicis brevis|adductor pollicis|lumbrical muscles of hand|interossei muscles of hand|palmar interossei",
    "iliopsoas": r"iliacus|psoas",
    "adductors": r"adductor (longus|brevis|magnus|minimus)|gracilis|pectineus",
    "intercostals": r"intercostal muscles|levatores (breves|longi) costarum|transversus thoracis",
    "neck_muscles": r"sternocleidomastoid|scalenus|longus (capitis|colli)|platysma|digastric|mylohyoid|geniohyoid|omohyoid|sternohyoid|sternothyroid|thyrohyoid|stylohyoid",
    "pelvic_floor": r"coccygeus|iliococcygeus|pubococcygeus|pubo-analis|external anal sphincter",
    "quadriceps": r"rectus femoris|vastus|sartorius",
    "rotator_cuff": r"supraspinatus|infraspinatus|teres minor|subscapularis",
    "shin_muscles": r"tendon of extensor digitorum longus|tibialis|extensor digitorum longus|extensor hallucis longus|fibularis|flexor digitorum longus|flexor hallucis longus",
    "shoulder_muscles": r"teres major|coracobrachialis",
    "trapezius": r"part of trapezius",
    "upper_arm_muscles": r"biceps brachii|brachialis|triceps brachii",
}
UNSIDED = {"abdominal_muscles", "diaphragm", "pelvic_floor"}
SKIP = re.compile(r"fascia|bursa|ligament|retinaculum|sheath|septum|aponeurosis|tendon$|tendinous|tarsus|trochlea|linea alba|tract$|arch$|^muscular system", re.I)

# the few tendons and aponeuroses that fill visible gaps (the Achilles tendon, the centre line of the abs, the palm and
# sole, the shin tendons); the large fascial sheets (iliotibial tract, thoracolumbar fascia) would bury the muscles
ALLOW = re.compile(r"^(calcaneal tendon|linea alba|palmar aponeurosis|plantar aponeurosis|tendon of extensor digitorum longus)$", re.I)

def current_boxes(path):
    b = open(path, "rb").read(); n = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + n]); out = {}
    for node in j["nodes"]:
        if "mesh" not in node: continue
        acc = j["accessors"][j["meshes"][node["mesh"]]["primitives"][0]["attributes"]["POSITION"]]
        q = 32767.0 if acc.get("normalized") else 1.0
        s, t = node.get("scale", [1, 1, 1]), node.get("translation", [0, 0, 0])
        lo = Vector([acc["min"][i] / q * s[i] + t[i] for i in range(3)]); hi = Vector([acc["max"][i] / q * s[i] + t[i] for i in range(3)])
        out[node["name"]] = (Vector((lo.x, -hi.z, lo.y)), Vector((hi.x, -lo.z, hi.y)))
    return out

def bounds(objs):
    pts = [o.matrix_world @ v.co for o in objs for v in o.data.vertices]
    return Vector(map(min, *pts)), Vector(map(max, *pts))

boxes = current_boxes(CURRENT)
print("opening", flush=True)
bpy.ops.wm.open_mainfile(filepath=SRC, load_ui=False)
work = bpy.data.scenes.new("zm")
# every muscle object of the "Muscular system" collection: decide its group from the name first, and only then build
# the mesh (evaluating all ~700 objects at once, modifiers included, runs out of memory)
groups, unassigned = {}, []
for o in list(bpy.data.objects):
    if o.type != "MESH" or not len(o.data.polygons) or not any(c.name.startswith("4:") for c in o.users_collection): continue
    m = re.match(r"^(.*?)(?:\.([lrgx]))?$", o.name); base, side = m.group(1).strip("() "), m.group(2)
    if SKIP.search(base) and not ALLOW.search(base): continue
    hit = next((g for g, rx in G.items() if re.search(rx, base, re.I)), None)
    if not hit: unassigned.append(f"{base}.{side}"); continue
    if hit in UNSIDED: key = hit
    elif side in ("l", "r"): key = f"{hit}_{side}"
    else: unassigned.append(f"{base}.{side} (no side)"); continue
    me = o.data.copy(); me.transform(o.matrix_world)   # the raw mesh: evaluating the whole Z-Anatomy scene runs out of memory
    if o.matrix_world.determinant() < 0:
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    groups.setdefault(key, []).append(me)

def merged(key):
    bm = bmesh.new()
    for me in groups[key]: bm.from_mesh(me)
    me = bpy.data.meshes.new(key); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(key, me); work.collection.objects.link(ob); return ob

print("groups", {k: len(v) for k, v in groups.items()}, flush=True)
obs = {k: merged(k) for k in groups}
print("merged", flush=True)
# one similarity transform (no rotation) for all parts: height and the centre of the whole muscle layer, matched to the
# current model's muscle layer
zl, zh = bounds(list(obs.values()))
mk = [k for k in boxes if k in obs]
tl = Vector((min(boxes[k][0][i] for k in mk) for i in range(3))); th = Vector((max(boxes[k][1][i] for k in mk) for i in range(3)))
k = (th.z - tl.z) / (zh.z - zl.z)
fit = Matrix.Translation(((tl + th) / 2)) @ Matrix.Scale(k, 4) @ Matrix.Translation(-((zl + zh) / 2))
report = {"fit_scale": round(k, 4), "unassigned": sorted(set(unassigned)), "missing_in_z": [x for x in boxes if x in obs or True and False], "keys": {}}
BUDGET = int(os.environ.get("MUSCLE_TRIS", "900000"))   # triangles for the whole layer: Z-Anatomy's muscles are far denser than a phone wants
total = 0
for ob in obs.values():
    ob.data.transform(fit)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free(); total += len(ob.data.polygons)
ratio = min(1.0, BUDGET / total); print("tris", total, "ratio", round(ratio, 3), flush=True)
report["tris_before"], report["decimate_ratio"] = total, round(ratio, 3)
for key, ob in obs.items():
    if ratio < 1:
        d = ob.modifiers.new("dec", "DECIMATE"); d.decimate_type = "COLLAPSE"; d.ratio = ratio; d.use_collapse_triangulate = True; d.delimit = {"NORMAL"} if False else set()
        work.view_layers[0].update(); dgw = work.view_layers[0].depsgraph
        ev = bpy.data.meshes.new_from_object(ob.evaluated_get(dgw), depsgraph=dgw); ob.modifiers.clear(); old = ob.data; ob.data = ev; bpy.data.meshes.remove(old)
    ev = ob.data; ev.name = key; ev.shade_smooth()
    lo, hi = bounds([ob])
    if key in boxes:
        tlo, thi = boxes[key]
        report["keys"][key] = {"faces": len(ev.polygons), "size_vs_current": [round((hi[i] - lo[i]) / max(1e-6, thi[i] - tlo[i]), 2) for i in range(3)],
                               "centre_offset_mm": [round(((lo + hi) / 2 - (tlo + thi) / 2)[i] * 1000) for i in range(3)]}
    else: report["keys"][key] = {"faces": len(ev.polygons), "NOT_IN_CURRENT": True}
report["missing_in_z"] = sorted(x for x in boxes if re.search(r"(muscles|calf|gluteal|hamstrings|adductors|iliopsoas|quadriceps|trapezius|deltoid|rotator|diaphragm|pelvic)", x) and x not in obs)
for s in list(bpy.data.scenes):
    if s != work: bpy.data.scenes.remove(s)
for o in work.collection.objects: o.select_set(True, view_layer=work.view_layers[0])
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", use_selection=True, export_normals=True, export_materials="NONE", export_yup=True, export_apply=True)
print("REPORT", json.dumps(report))
if REPORT: json.dump(report, open(REPORT, "w"), indent=1)
