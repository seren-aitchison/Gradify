#!/usr/bin/env python3
"""Make the Z-Anatomy muscle layer fuller. Z-Anatomy is an écorché: every muscle is shown at its leanest, so thighs,
upper arms and calves read thin next to a trained body. Limb groups are scaled outward from the limb's own centre line
(taken from all the muscles of that limb segment together, so neighbours stay in step) with a profile that peaks at the
belly and fades to nothing at the tendons; trunk and hip muscles are pushed out along their normals.
Usage: fuller-zmuscles.py in.glb out.glb [strength] [--male]      (strength 1.0 = the amounts below)
--male adds the male-only sculpt on top (never applied to the female, which is warped from the plain fuller layer): arms
that are deep front-to-back (read from the side), a modest deltoid and trapezius, fuller pecs and lats, a thick neck, and
more shapely legs (quad sweep, diamond calves, fuller hamstrings and glutes). No V-taper: the trunk keeps its natural width."""
import json, struct, sys
import numpy as np

# segment: (keys, {key: (belly position 0..1 from the distal to the proximal end, width, extra radius at the belly)})
LIMBS = {
    "thigh": (["quadriceps", "hamstrings", "adductors"], {"quadriceps": (0.62, 0.30, 0.17), "hamstrings": (0.68, 0.28, 0.22), "adductors": (0.70, 0.30, 0.13)}),
    "calf": (["calf", "shin_muscles"], {"calf": (0.68, 0.25, 0.15), "shin_muscles": (0.55, 0.30, 0.06)}),
    "upper_arm": (["upper_arm_muscles"], {"upper_arm_muscles": (0.5, 0.35, 0.26)}),
    "forearm": (["forearm_muscles"], {"forearm_muscles": (0.28, 0.32, 0.20)}),
}
NORMAL_MM = {"gluteal": 8, "deltoid": 6, "chest_muscles": 4, "back_muscles": 3, "abdominal_muscles": 3, "trapezius": 4, "shoulder_muscles": 4, "rotator_cuff": 3}
# the male-only sculpt, applied after the above
MALE_LIMBS = {
    # a 3rd element (x, z) weights the radial growth, so the arms gain depth (seen from the side) more than width
    "upper_arm": (["upper_arm_muscles"], {"upper_arm_muscles": (0.5, 0.35, 0.30)}, (0.35, 1.0)),
    "forearm": (["forearm_muscles"], {"forearm_muscles": (0.28, 0.32, 0.16)}, (0.4, 1.0)),
    "neck": (["neck_muscles"], {"neck_muscles": (0.2, 0.35, 0.22)}),   # both sides scale about one centre line
    "thigh": (["quadriceps", "hamstrings"], {"quadriceps": (0.55, 0.30, -0.075), "hamstrings": (0.66, 0.28, 0.05)}),
    "calf": (["calf"], {"calf": (0.70, 0.20, 0.12)}),
    "hamwide": (["hamstrings"], {"hamstrings": (0.55, 0.40, 0.10)}, (1.6, 0.7)),   # a touch larger and wider on the back view
    "hamup": (["hamstrings"], {"hamstrings": (0.95, 0.14, 0.22)}),   # the upper hamstrings fill out where they meet the glutes
}
MALE_NORMAL_MM = {"deltoid": 6, "trapezius": 5, "chest_muscles": 3, "back_muscles": 2, "shoulder_muscles": 3, "rotator_cuff": 2, "upper_arm_muscles": 3, "hand_muscles": 3.5, "gluteal": 3}
MALE_SHIFT = {"deltoid": -0.003, "upper_arm_muscles": -0.003, "forearm_muscles": -0.003, "hand_muscles": -0.003}

def read(path):
    f = open(path, "rb").read(); l = struct.unpack("<I", f[12:16])[0]; return json.loads(f[20:20 + l]), bytearray(f[20 + l + 8:])

def base_key(name):
    return name.rsplit("_", 1)[0] if name[-2:] in ("_l", "_r") else name

def main(src, dst, k=1.0, male=False):
    j, b = read(src); mesh = {}
    for n in j["nodes"]:
        if "mesh" not in n: continue
        p = j["meshes"][n["mesh"]]["primitives"][0]; a = j["accessors"][p["attributes"]["POSITION"]]; v = j["bufferViews"][a["bufferView"]]
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        mesh[n["name"]] = dict(p=p, a=a, o=o, P=np.frombuffer(b, np.float32, a["count"] * 3, o).reshape(-1, 3).astype(np.float64).copy())
    g = lambda x, mu, sd: np.exp(-0.5 * ((x - mu) / sd) ** 2)

    def normals(name):
        m = mesh[name]; na = j["accessors"][m["p"]["attributes"]["NORMAL"]]; nv = j["bufferViews"][na["bufferView"]]
        return np.frombuffer(b, np.float32, na["count"] * 3, nv.get("byteOffset", 0) + na.get("byteOffset", 0)).reshape(-1, 3)

    def limbs(table):
        for side in ("l", "r", "lr"):
            for seg, (keys, prof, *aw) in table.items():
                xw, zw = aw[0] if aw else (1.0, 1.0)
                if (side == "lr") != (seg == "neck"): continue
                ks = [f"{x}_{sd}" for x in keys for sd in side if f"{x}_{sd}" in mesh]
                if not ks: continue
                U = np.concatenate([mesh[x]["P"] for x in ks]); y0, y1 = U[:, 1].min(), U[:, 1].max()
                bins = np.linspace(y0, y1, 41); idx = np.clip(np.digitize(U[:, 1], bins) - 1, 0, 39)
                cen = np.array([U[idx == i][:, [0, 2]].mean(0) if (idx == i).any() else [np.nan, np.nan] for i in range(40)])
                for c in range(2):   # fill empty slabs, smooth the centre line
                    bad = np.isnan(cen[:, c]); cen[bad, c] = np.interp(np.flatnonzero(bad), np.flatnonzero(~bad), cen[~bad, c])
                    cen[:, c] = np.convolve(np.pad(cen[:, c], 2, mode="edge"), np.ones(5) / 5, mode="valid")
                for x in ks:
                    tp, w, amp = prof[base_key(x)]; P = mesh[x]["P"]; t = (P[:, 1] - y0) / max(1e-9, y1 - y0)
                    sc = 1.0 + k * amp * np.exp(-(((t - tp) / w) ** 2))
                    i = np.clip(np.digitize(P[:, 1], bins) - 1, 0, 39); c = cen[i]
                    P[:, 0] = c[:, 0] + (P[:, 0] - c[:, 0]) * (1 + (sc - 1) * xw); P[:, 2] = c[:, 1] + (P[:, 2] - c[:, 1]) * (1 + (sc - 1) * zw)

    def push(table):
        for name, m in mesh.items():
            mm = table.get(base_key(name), 0) * k
            if mm: m["P"] = m["P"] + normals(name) * mm / 1000

    if male:
        # arms and shoulders carried outward (left = +x), so they sit proud of the chest rather than flush against it
        for name, m in mesh.items():
            sh = MALE_SHIFT.get(base_key(name), 0) * k
            if sh and name[-2:] in ("_l", "_r"): m["P"][:, 0] += sh * (1 if name.endswith("_l") else -1)
    limbs(LIMBS); push(NORMAL_MM)
    if male:   # a straighter, less hourglass torso: widen the waist so it stays close to the width of the ribs and hips
        for name, m in mesh.items():
            if base_key(name) in ("abdominal_muscles", "back_muscles", "intercostals", "chest_muscles"):
                y = m["P"][:, 1]; m["P"][:, 0] *= 1 + k * 0.09 * g(y, 1.09, 0.09)
    if male:   # lower abdominals / inguinal fill: the pelvis showed as grey triangles beside the lower abs, so the lowest
        # part of the abdominal layer is widened and carried a little forward and down to cover it
        for name, m in mesh.items():
            if base_key(name) == "abdominal_muscles":
                y = m["P"][:, 1]; w = np.clip((0.99 - y) / 0.14, 0, 1); w = w * w * (3 - 2 * w)
                m["P"][:, 0] *= 1 + 0.42 * w; m["P"][:, 2] += 0.016 * w; m["P"][:, 1] -= 0.050 * w
    if male:   # a touch narrower through the torso above the hips
        for name, m in mesh.items():
            if base_key(name) in ("abdominal_muscles", "back_muscles", "intercostals", "chest_muscles", "trapezius"):
                y = m["P"][:, 1]; t = np.clip((y - 0.95) / 0.15, 0, 1); m["P"][:, 0] *= 1 - 0.045 * k * t * t * (3 - 2 * t)
    if male:   # the gluteals stuck out at the sides like wings: draw them in towards the midline and keep them smooth
        for name, m in mesh.items():
            if base_key(name) == "gluteal":   # rounder and narrower: less width, more projection
                m["P"][:, 0] *= 0.945; zc = m["P"][:, 2].mean(); m["P"][:, 2] = zc + (m["P"][:, 2] - zc) * 1.10
            if base_key(name) == "hamstrings":   # reach up under the glutes so no bare strip is left above them
                y = m["P"][:, 1]; t = np.clip((y - y.min()) / (y.max() - y.min()), 0, 1); m["P"][:, 1] += 0.06 * t ** 3
    if male: limbs(MALE_LIMBS); push(MALE_NORMAL_MM)
    if male:   # a thin sheet at the front of the neck stood proud of the throat, under the chin: flatten whatever is ahead of the skin
        for name, m in mesh.items():
            if base_key(name) == "neck_muscles":
                Pn = m["P"]; lim = np.clip(0.04 - (Pn[:, 1] - 1.46) * 1.0, -0.02, 0.05)   # how far forward the throat skin reaches at each height
                f = (Pn[:, 1] > 1.43) & (np.abs(Pn[:, 0]) < 0.07) & (Pn[:, 2] > lim); Pn[f, 2] = lim[f] + (Pn[f, 2] - lim[f]) * 0.1

    for name, m in mesh.items():
        W = m["P"].astype(np.float32); b[m["o"]:m["o"] + W.nbytes] = W.tobytes(); m["a"]["min"], m["a"]["max"] = [float(x) for x in W.min(0)], [float(x) for x in W.max(0)]
        ia = j["accessors"][m["p"]["indices"]]; iv = j["bufferViews"][ia["bufferView"]]
        I = np.frombuffer(b, {5125: np.uint32, 5123: np.uint16}[ia["componentType"]], ia["count"], iv.get("byteOffset", 0) + ia.get("byteOffset", 0)).reshape(-1, 3).astype(np.int64)
        W64 = W.astype(np.float64); fn = np.cross(W64[I[:, 1]] - W64[I[:, 0]], W64[I[:, 2]] - W64[I[:, 0]]); N = np.zeros_like(W64)
        for c in range(3): np.add.at(N, I[:, c], fn)
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
        na = j["accessors"][m["p"]["attributes"]["NORMAL"]]; nv = j["bufferViews"][na["bufferView"]]; no = nv.get("byteOffset", 0) + na.get("byteOffset", 0)
        b[no:no + N.astype(np.float32).nbytes] = N.astype(np.float32).tobytes()
    js = json.dumps(j, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4)
    open(dst, "wb").write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(b)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(b), 0x004E4942) + bytes(b))
    print("fuller: strength", k, "male" if male else "")

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], args[1], float(args[2]) if len(args) > 2 else 1.0, "--male" in sys.argv)
