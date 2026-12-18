#!/usr/bin/env python3
"""Make the Z-Anatomy muscle layer fuller. Z-Anatomy is an écorché: every muscle is shown at its leanest, so thighs,
upper arms and calves read thin next to a trained body. Limb groups are scaled outward from the limb's own centre line
(taken from all the muscles of that limb segment together, so neighbours stay in step) with a profile that peaks at the
belly and fades to nothing at the tendons; trunk and hip muscles are pushed out along their normals.
Usage: fuller-zmuscles.py in.glb out.glb [strength]      (strength 1.0 = the amounts below)"""
import json, struct, sys
import numpy as np

# segment: (keys, belly position 0..1 from the distal to the proximal end, width, extra radius at the belly)
LIMBS = {
    "thigh": (["quadriceps", "hamstrings", "adductors"], {"quadriceps": (0.62, 0.30, 0.17), "hamstrings": (0.68, 0.28, 0.22), "adductors": (0.70, 0.30, 0.13)}),
    "calf": (["calf", "shin_muscles"], {"calf": (0.68, 0.25, 0.15), "shin_muscles": (0.55, 0.30, 0.06)}),
    "upper_arm": (["upper_arm_muscles"], {"upper_arm_muscles": (0.5, 0.35, 0.26)}),
    "neck": (["neck_muscles"], {"neck_muscles": (0.2, 0.35, 0.30)}),
    "forearm": (["forearm_muscles"], {"forearm_muscles": (0.28, 0.32, 0.20)}),
}
NORMAL_MM = {"gluteal": 8, "deltoid": 6, "chest_muscles": 4, "back_muscles": 3, "abdominal_muscles": 3, "trapezius": 8, "shoulder_muscles": 4, "rotator_cuff": 3, "iliopsoas": 0}

def read(path):
    f = open(path, "rb").read(); l = struct.unpack("<I", f[12:16])[0]; return json.loads(f[20:20 + l]), bytearray(f[20 + l + 8:])

def main(src, dst, k=1.0):
    j, b = read(src); mesh = {}
    for n in j["nodes"]:
        if "mesh" not in n: continue
        p = j["meshes"][n["mesh"]]["primitives"][0]; a = j["accessors"][p["attributes"]["POSITION"]]; v = j["bufferViews"][a["bufferView"]]
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        mesh[n["name"]] = dict(p=p, a=a, o=o, P=np.frombuffer(b, np.float32, a["count"] * 3, o).reshape(-1, 3).astype(np.float64).copy())
    for side in ("l", "r", "lr"):
        for seg, (keys, prof) in LIMBS.items():
            if (side == "lr") != (seg == "neck"): continue   # the neck is one column: both sides scale about one centre line
            ks = [f"{x}_{s}" for x in keys for s in side if f"{x}_{s}" in mesh]
            if not ks: continue
            U = np.concatenate([mesh[x]["P"] for x in ks]); y0, y1 = U[:, 1].min(), U[:, 1].max()
            bins = np.linspace(y0, y1, 41); idx = np.clip(np.digitize(U[:, 1], bins) - 1, 0, 39)
            cen = np.array([U[idx == i][:, [0, 2]].mean(0) if (idx == i).any() else [np.nan, np.nan] for i in range(40)])
            for c in range(2):   # fill empty slabs, smooth the centre line
                m = np.isnan(cen[:, c]); cen[m, c] = np.interp(np.flatnonzero(m), np.flatnonzero(~m), cen[~m, c])
                cen[:, c] = np.convolve(np.pad(cen[:, c], 2, mode="edge"), np.ones(5) / 5, mode="valid")
            for x in ks:
                tp, w, amp = prof[x.rsplit("_", 1)[0]]; P = mesh[x]["P"]; t = (P[:, 1] - y0) / max(1e-9, y1 - y0)
                s = 1.0 + k * amp * np.exp(-(((t - tp) / w) ** 2))
                i = np.clip(np.digitize(P[:, 1], bins) - 1, 0, 39); c = cen[i]
                P[:, 0] = c[:, 0] + (P[:, 0] - c[:, 0]) * s; P[:, 2] = c[:, 1] + (P[:, 2] - c[:, 1]) * s
    for name, m in mesh.items():
        base = name.rsplit("_", 1)[0] if name[-2:] in ("_l", "_r") else name
        mm = NORMAL_MM.get(base, 0) * k
        if mm:
            na = j["accessors"][m["p"]["attributes"]["NORMAL"]]; nv = j["bufferViews"][na["bufferView"]]
            N = np.frombuffer(b, np.float32, na["count"] * 3, nv.get("byteOffset", 0) + na.get("byteOffset", 0)).reshape(-1, 3)
            m["P"] = m["P"] + N * mm / 1000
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
    print("fuller: strength", k)

if __name__ == "__main__": main(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.0)
