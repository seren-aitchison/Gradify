#!/usr/bin/env python3
"""The male head surface: the female model's head (MakeHuman, CC0: ears, lips, eyelids, a finely modelled face)
warped onto the male skull with a thin-plate spline, so the face takes the male skull's brow, jaw and proportions.
The male standard model's own head is a coarse 20k-triangle scan surface with no ears.
Usage: make-male-head.py plain-male.glb plain-female.glb out.glb
Writes one mesh, "head_surface", in the male model's world frame (metres, Y up, facing +z), trimmed to the head and a
short neck (the body view fades it out below the jaw)."""
import json, struct, sys
import numpy as np
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree

def read(path):
    f = open(path, "rb").read(); l = struct.unpack("<I", f[12:16])[0]; return json.loads(f[20:20 + l]), f[20 + l + 8:]

def meshes(path):
    j, b = read(path); out = {}
    for n in j["nodes"]:
        if "mesh" not in n: continue
        p = j["meshes"][n["mesh"]]["primitives"][0]
        def acc(i, dt, k):
            a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]
            return np.frombuffer(b, dt, a["count"] * k, v.get("byteOffset", 0) + a.get("byteOffset", 0)).reshape(-1, k)
        P = acc(p["attributes"]["POSITION"], np.float32, 3).astype(np.float64) * np.array(n.get("scale", [1, 1, 1])) + np.array(n.get("translation", [0, 0, 0]))
        ia = j["accessors"][p["indices"]]
        out[n["name"]] = (P, acc(p["indices"], {5125: np.uint32, 5123: np.uint16}[ia["componentType"]], 1).reshape(-1, 3).astype(np.int64))
    return out

def main(pm, pf, out, cut_below_jaw=0.045, radius=0.062):
    M, F = meshes(pm), meshes(pf)
    ms = np.concatenate([M["skull"][0], M["mandible"][0]]); fs = np.concatenate([F["skull"][0], F["mandible"][0]])
    # 1. per-axis box fit of the female skull + jaw onto the male's
    lo, hi, flo, fhi = ms.min(0), ms.max(0), fs.min(0), fs.max(0); k = (hi - lo) / (fhi - flo)
    aff = lambda P: (P - flo) * k + lo
    # 2. landmarks: the jaw by index (same topology in both models), the skull by nearest male point
    sub = np.arange(0, len(F["skull"][0]), 40); A = [aff(F["skull"][0][sub])]; tree = cKDTree(M["skull"][0]); mi = np.arange(0, len(F["mandible"][0]), 3); A.append(aff(F["mandible"][0][mi]))
    B = [M["skull"][0][tree.query(A[0])[1]], M["mandible"][0][mi]]
    A, B = np.concatenate(A), np.concatenate(B)
    warp = RBFInterpolator(A, B - A, kernel="thin_plate_spline", smoothing=1e-2)   # global and smooth: a local fit tears the skin where it is far from the bone
    P, I = F["skin"]
    ym = M["mandible"][0][:, 1].min() - cut_below_jaw
    # head region of the female skin first (a generous box), then warp, then trim in the male frame
    keep = (P[:, 1] > F["mandible"][0][:, 1].min() - 0.10) & (np.abs(P[:, 0]) < 0.13)   # not the shoulders or arms: the spline is only trustworthy near the skull
    W = aff(P); W = W + warp(W)
    axis = np.array([0.0, (M["mandible"][0][:, 2].min() + M["mandible"][0][:, 2].max()) / 2 - 0.05])   # the neck sits well behind the jaw
    rad = np.hypot(W[:, 0] - axis[0], W[:, 2] - axis[1])
    ok = keep & (W[:, 1] > ym) & (rad < np.where(W[:, 1] > M["mandible"][0][:, 1].min() - 0.005, 0.14, radius))
    tri = I[ok[I].all(1)]
    used = np.unique(tri); remap = -np.ones(len(W), np.int64); remap[used] = np.arange(len(used))
    V, T = W[used], remap[tri]
    fn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V)
    for c in range(3): np.add.at(N, T[:, c], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
    # how well does it sit on the skull? male skull points that end up outside the new surface would poke through
    print("head_surface", len(V), "verts", len(T), "tris; y", V[:, 1].min().round(3), V[:, 1].max().round(3), "x", V[:, 0].min().round(3), V[:, 0].max().round(3))
    pts = np.concatenate([V.astype(np.float32).ravel().view(np.uint8), N.astype(np.float32).ravel().view(np.uint8), T.astype(np.uint32).ravel().view(np.uint8)]).tobytes()
    nb = V.size * 4
    j = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"name": "head_surface", "mesh": 0}],
         "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1}, "indices": 2}]}], "buffers": [{"byteLength": len(pts)}],
         "bufferViews": [{"buffer": 0, "byteOffset": 0, "byteLength": nb}, {"buffer": 0, "byteOffset": nb, "byteLength": nb}, {"buffer": 0, "byteOffset": 2 * nb, "byteLength": T.size * 4}],
         "accessors": [{"bufferView": 0, "componentType": 5126, "count": len(V), "type": "VEC3", "min": V.min(0).tolist(), "max": V.max(0).tolist()},
                       {"bufferView": 1, "componentType": 5126, "count": len(V), "type": "VEC3"}, {"bufferView": 2, "componentType": 5125, "count": T.size, "type": "SCALAR"}]}
    js = json.dumps(j, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4); pts += b"\0" * (-len(pts) % 4)
    open(out, "wb").write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(pts)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(pts), 0x004E4942) + pts)

if __name__ == "__main__": main(*sys.argv[1:4])
