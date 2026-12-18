#!/usr/bin/env python3
"""Fit the Z-Anatomy male muscles to the female body: a thin-plate-spline warp from the male standard model to the
female standard model, driven by landmarks on the 126 structures both share (each structure's centroid and its bounding-box corners), applied to the Z-Anatomy muscle layer. This is how the female body itself was made from the male
anatomy (see kit/vendor/anatomy/ATTRIBUTION.md), so the result is a female-proportioned version of the male
musculature, not female-specific anatomy.
Usage: warp-zmuscles-female.py plain-male.glb plain-female.glb zmuscles-male.glb out.glb [report.json]
(plain-*.glb: gltfpack -noq -kn output, as in build-anatomy-smooth.sh)"""
import json, struct, sys
import numpy as np
from scipy.interpolate import RBFInterpolator

def read(path):
    f = open(path, "rb").read(); l = struct.unpack("<I", f[12:16])[0]
    return json.loads(f[20:20 + l]), f[20 + l + 8:]

def acc(j, b, i, dt, n):
    a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]
    return np.frombuffer(b, dt, a["count"] * n, v.get("byteOffset", 0) + a.get("byteOffset", 0)).reshape(-1, n)

def world(path):
    j, b = read(path); out = {}
    for n in j["nodes"]:
        if "mesh" not in n: continue
        p = j["meshes"][n["mesh"]]["primitives"][0]
        P = acc(j, b, p["attributes"]["POSITION"], np.float32, 3).astype(np.float64) * np.array(n.get("scale", [1, 1, 1])) + np.array(n.get("translation", [0, 0, 0]))
        out[n["name"]] = P
    return out

def landmarks(M, F):
    """Each shared structure's centroid and the 8 corners of its bounding box (corners of the axis extremes were tried
    and ripple badly: median box error 22 mm, worst 100+ mm, against 11 and 59 here)."""
    A, B = [], []
    for k in M:
        if k not in F or k == "skin": continue
        P, Q = M[k], F[k]; A.append(P.mean(0)); B.append(Q.mean(0))
        lo, hi, lo2, hi2 = P.min(0), P.max(0), Q.min(0), Q.max(0)
        for c in range(8):
            s = [(c >> i) & 1 for i in range(3)]; A.append(np.where(s, hi, lo)); B.append(np.where(s, hi2, lo2))
    return np.array(A), np.array(B)

def main(pm, pf, zm, out, report=None):
    M, F = world(pm), world(pf)
    A, B = landmarks(M, F)
    # a little smoothing so mismatched extremes don't ripple through the muscles
    warp = RBFInterpolator(A, B - A, kernel="thin_plate_spline", smoothing=1e-2)
    # validate on the standard muscles: warp the male ones and compare each structure's box with the female's
    err = {}
    for k in M:
        if k not in F or k == "skin": continue
        P = M[k][::7]; W = P + warp(P)
        err[k] = float(np.abs(np.array([W.min(0), W.max(0)]) - np.array([F[k].min(0), F[k].max(0)])).max())
    j, b = read(zm); bufs = bytearray(b)
    for n in j["nodes"]:
        if "mesh" not in n: continue
        p = j["meshes"][n["mesh"]]["primitives"][0]; a = j["accessors"][p["attributes"]["POSITION"]]; v = j["bufferViews"][a["bufferView"]]
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
        P = np.frombuffer(b, np.float32, a["count"] * 3, o).reshape(-1, 3).astype(np.float64)
        W = (P + warp(P)).astype(np.float32); bufs[o:o + W.nbytes] = W.tobytes()
        a["min"], a["max"] = [float(x) for x in W.min(0)], [float(x) for x in W.max(0)]
        # normals follow the new shape
        ia = j["accessors"][p["indices"]]; iv = j["bufferViews"][ia["bufferView"]]
        I = np.frombuffer(b, {5125: np.uint32, 5123: np.uint16}[ia["componentType"]], ia["count"], iv.get("byteOffset", 0) + ia.get("byteOffset", 0)).reshape(-1, 3).astype(np.int64)
        fn = np.cross(W[I[:, 1]] - W[I[:, 0]], W[I[:, 2]] - W[I[:, 0]]).astype(np.float64); N = np.zeros((len(W), 3))
        for c in range(3): np.add.at(N, I[:, c], fn)
        N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
        na = j["accessors"][p["attributes"]["NORMAL"]]; nv = j["bufferViews"][na["bufferView"]]; no = nv.get("byteOffset", 0) + na.get("byteOffset", 0)
        bufs[no:no + N.astype(np.float32).nbytes] = N.astype(np.float32).tobytes()
    js = json.dumps(j, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4)
    open(out, "wb").write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bufs)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(bufs), 0x004E4942) + bytes(bufs))
    worst = sorted(err.items(), key=lambda x: -x[1])[:8]
    print("landmarks", len(A), "median box error mm", round(float(np.median(list(err.values()))) * 1000, 1), "worst", [(k, round(v * 1000)) for k, v in worst])
    if report: json.dump(err, open(report, "w"), indent=1)

if __name__ == "__main__": main(*sys.argv[1:6])
