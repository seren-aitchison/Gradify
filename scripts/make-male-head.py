#!/usr/bin/env python3
"""The male head surface: the female model's head (MakeHuman, CC0: ears, lips, eyelids, a finely modelled face)
warped onto the male skull with a thin-plate spline, so the face takes the male skull's brow, jaw and proportions.
The male standard model's own head is a coarse 20k-triangle scan surface with no ears.
Usage: make-male-head.py plain-male.glb plain-female.glb out.glb [masculinity, default 1.0]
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

def masculinise(V, N, chin_y, top_y, axis_z, strength=1.0):
    """Push the borrowed MakeHuman face towards a strong male one, in the male frame (positions as fractions of the head
    height from chin to crown; Gaussian patches, so the surface stays smooth): a heavy brow ridge, a wide square jaw
    with prominent angles and a strong chin, cheekbones, eyes and nose set wider, a flatter, narrower cranium (less
    bulbous) and a thick neck."""
    H = top_y - chin_y; g = lambda x, mu, sd: np.exp(-0.5 * ((x - mu) / sd) ** 2); st = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
    y = (V[:, 1] - chin_y) / H; ax = np.abs(V[:, 0]); front = np.clip(V[:, 2] / 0.05, 0, 1)
    # 1. cranium: narrower above the temples and flatter at the back, so the head is less of a balloon
    V = V.copy(); up = st(y, 0.50, 0.85); back = np.clip(-(V[:, 2] - axis_z) / 0.06, 0, 1)
    V[:, 0] *= 1 - 0.115 * strength * up
    V[:, 2] = axis_z + (V[:, 2] - axis_z) * (1 - 0.10 * strength * up * back)
    V[:, 1] -= 0.012 * strength * st(y, 0.7, 1.0)
    # 2. wider-set features: eyes (much wider), nose, cheekbones (x stretched, on the front of the face only)
    V[:, 0] *= 1 + strength * (0.27 * g(y, 0.575, 0.055) * front + 0.13 * g(y, 0.45, 0.04) * g(ax, 0.0, 0.03) * front)
    V[:, 1] -= 0.0008 * strength * g(y, 0.585, 0.040) * st(ax, 0.018, 0.048) * front   # outer eye corners down: less upturned
    wy = g(y, 0.575, 0.032) * g(ax, 0.034, 0.022) * front   # open the eyes: stretch the lids apart about the eye centre, so they are rounder
    V[:, 1] += (y - 0.575) * H * 0.40 * strength * wy
    V[:, 1] -= 0.009 * strength * g(y, 0.14, 0.07) * st(ax, 0.04, 0.07)   # lower jaw angles: a longer ramus
    # 3. bumps along the normal (negative = pressed in)
    y = (V[:, 1] - chin_y) / H; ax = np.abs(V[:, 0]); d = np.zeros(len(V))
    d += 0.0010 * g(y, 0.640, 0.038) * g(ax, 0.034, 0.020) * front          # brow: two lateral ridges, not one bar
    d += 0.0004 * g(y, 0.640, 0.038) * g(ax, 0.0, 0.018) * front            #   ... with a lighter glabella between
    d += 0.0024 * g(y, 0.575, 0.050) * g(ax, 0.034, 0.024) * front          # fill the eye sockets: eyes less deep set
    d += 0.0050 * g(y, 0.600, 0.045) * g(ax, 0.0, 0.013) * front            # nose bridge, higher and stronger (root of the nose)
    d += 0.0060 * g(y, 0.500, 0.080) * g(ax, 0.0, 0.012) * front
    d += 0.0075 * g(y, 0.450, 0.030) * g(ax, 0.0, 0.013) * front            # bigger nose tip and base, in proportion to the face            # straight, raised dorsum
    d -= 0.0045 * g(y, 0.300, 0.020) * g(ax, 0.0, 0.020) * front            # thinner upper lip
    d -= 0.0052 * g(y, 0.232, 0.022) * g(ax, 0.0, 0.020) * front            # thinner lower lip
    d += 0.0085 * g(y, 0.040, 0.038) * g(ax, 0.0, 0.024) * front            # chin, more defined
    d -= 0.0025 * g(y, 0.150, 0.022) * g(ax, 0.0, 0.020) * front            # a crease under the lower lip, which sets the chin off
    d += 0.0022 * g(y, 0.035, 0.030) * g(ax, 0.026, 0.012) * front          # square the chin's corners a touch
    d += 0.0050 * g(y, 0.140, 0.100) * g(ax, 0.060, 0.040)                  # jaw angles, both sides
    d += 0.0 * g(y, 0.290, 0.060) * g(ax, 0.060, 0.022) * front          # masseter / jawline
    d += 0.0070 * g(y, 0.400, 0.065) * g(ax, 0.078, 0.032) * front          # high cheekbones
    d -= 0.0 * g(y, 0.300, 0.060) * g(ax, 0.068, 0.030) * front          # hollow beneath them: chiselled
    V = V + N * (d * strength)[:, None]
    # 4. a strong lower face without the box: broad, but the chin and jaw line taper a little
    V[:, 0] *= 1.0 + 0.0 * strength * g(y, 0.13, 0.08) - 0.030 * strength * g(y, 0.03, 0.04)
    V[:, 0] *= 1.0 + 0.27 * strength * g(y, 0.265, 0.035) * g(ax, 0.0, 0.055) * front   # wider mouth
    V[:, 1] -= 0.003 * strength * g(y, 0.02, 0.05) * g(ax, 0.0, 0.03) * front
    # 4b. longer and narrower, not bulbous: the whole head slims, the chin and lower face drop
    head = st(y, -0.06, 0.08)
    V[:, 0] *= 1 - 0.035 * strength * head
    V[:, 1] -= 0.004 * strength * st(1 - y, 0.35, 1.0) * head
    # 5. a thick neck: scaled out from its own axis below the jaw, tapering to nothing at the jaw
    below = st(np.clip((chin_y - 0.012 - V[:, 1]) / 0.09, 0, 1), 0, 1)
    ax0 = np.array([0.0, axis_z - 0.05]); k = 1 + 0.30 * strength * below
    V[:, 0] = ax0[0] + (V[:, 0] - ax0[0]) * k; V[:, 2] = ax0[1] + (V[:, 2] - ax0[1]) * k
    return V

def main(pm, pf, out, cut_below_jaw=0.09, radius=0.095, strength=1.0):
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
    ok = keep & (W[:, 1] > ym) & (rad < np.where(W[:, 1] > M["mandible"][0][:, 1].min() - 0.02, 0.14, radius))
    tri = I[ok[I].all(1)]
    used = np.unique(tri); remap = -np.ones(len(W), np.int64); remap[used] = np.arange(len(used))
    V, T = W[used], remap[tri]
    fn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V)
    for c in range(3): np.add.at(N, T[:, c], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
    V = masculinise(V, N, float(M["mandible"][0][:, 1].min()), float(M["skull"][0][:, 1].max()), float(axis[1]) + 0.05, strength)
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

if __name__ == "__main__": main(*sys.argv[1:4], strength=float(sys.argv[4]) if len(sys.argv) > 4 else 1.0)
