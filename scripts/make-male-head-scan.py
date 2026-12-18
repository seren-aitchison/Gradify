#!/usr/bin/env python3
"""The male head surface from a scanned head: "Infinite" 3D head scan by Lee Perry-Smith (Infinite Realities / Triple
Gangers), CC BY 3.0, as shipped in the three.js examples (scripts/vendor/LeePerrySmith.glb). It is a realistic male
head with ears, eyelids, a nose and lips of its own, so nothing has to be sculpted on top of the female MakeHuman head.
The scan is scaled and placed on the male skull: its crown and chin on the skull's, its cranium width on the skull's,
the back of its head on the back of the skull, and it is trimmed to the head and a short neck, then Loop-subdivided
twice (the scan is only 9k vertices).
Usage: make-male-head-scan.py plain-male.glb LeePerrySmith.glb out.glb
Writes one mesh, "head_surface", in the male model's world frame (metres, Y up, facing +z)."""
import importlib.util, json, struct, sys
import numpy as np

import os
here = os.path.dirname(os.path.abspath(__file__))
def load(name, file):
    spec = importlib.util.spec_from_file_location(name, f"{here}/{file}"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
head_mod = load("mmh", "make-male-head.py"); sub = load("sub", "subdivide-anatomy.py")

CHIN_Y, CROWN_Y = -1.25, 3.97            # scan units: the underside of the chin and the top of the head
TEMPLE = (1.5, 2.3)                       # the band of the cranium whose width is matched to the skull

def main(pm, scan, out, cut_below_jaw=0.24, radius=0.10, levels=2):
    M = head_mod.meshes(pm); ms = np.concatenate([M["skull"][0], M["mandible"][0]])
    j, b = head_mod.read(scan)
    meshes = head_mod.meshes(scan); P, I = next(iter(meshes.values()))
    # scale: crown to chin on the skull's (skin adds ~6 mm on top and ~8 mm under the chin)
    chin_m = M["mandible"][0][:, 1].min() - 0.008; top_m = M["skull"][0][:, 1].max() + 0.006
    s = (top_m - chin_m) / (CROWN_Y - CHIN_Y)
    # width: the scan's cranium at temple height against the skull's at the same height
    band = (P[:, 1] > TEMPLE[0]) & (P[:, 1] < TEMPLE[1]); sw = (np.ptp(P[band, 0]) * s)
    ylo = chin_m + (TEMPLE[0] - CHIN_Y) * s; yhi = chin_m + (TEMPLE[1] - CHIN_Y) * s
    sk = M["skull"][0]; kb = (sk[:, 1] > ylo) & (sk[:, 1] < yhi)
    skull_w = np.ptp(sk[kb, 0]) + 0.014
    sx = skull_w / sw
    W = np.empty_like(P)
    W[:, 0] = P[:, 0] * s * sx
    W[:, 1] = chin_m + (P[:, 1] - CHIN_Y) * s
    W[:, 2] = P[:, 2] * s
    W[:, 1] -= 0.010                      # the head sits a little lower and well forward on the neck
    # depth: the back of the scan's head on the back of the skull (plus skin)
    back = (P[:, 1] > 0.5) & (P[:, 1] < 3.0); dz = (sk[:, 2].min() - 0.006) - W[back, 2].min(); W[:, 2] += dz
    zb = sk[:, 2].min() - 0.006; W[:, 2] = zb + (W[:, 2] - zb) * 1.13 + 0.004   # the face stands further forward of the neck; the back of the head stays on the skull
    # a little sculpting towards a rugged male face (millimetres, broad smooth patches along the surface normal): heavier brow,
    # deeper-set eyes, hollow cheeks under the cheekbones, a stronger jawline
    g = lambda x, mu, sd: np.exp(-0.5 * ((x - mu) / sd) ** 2)
    fy = (W[:, 1] - chin_m) / (top_m - chin_m); fax = np.abs(W[:, 0]); front = np.clip((W[:, 2] - 0.0) / 0.05, 0, 1)
    fn = np.cross(W[I[:, 1]] - W[I[:, 0]], W[I[:, 2]] - W[I[:, 0]]); Nn = np.zeros_like(W)
    for c in range(3): np.add.at(Nn, I[:, c], fn)
    Nn /= np.maximum(np.linalg.norm(Nn, axis=1, keepdims=True), 1e-12)
    d = np.zeros(len(W))
    d += 0.0035 * g(fy, 0.585, 0.045) * (0.6 + 0.4 * g(fax, 0.032, 0.020)) * g(fax, 0.03, 0.04) * front   # brow ridge
    d -= 0.0030 * g(fy, 0.515, 0.035) * g(fax, 0.034, 0.024) * front                                       # deeper-set eyes
    d -= 0.0050 * g(fy, 0.30, 0.07) * g(fax, 0.062, 0.032) * front                                         # hollow cheeks
    d += 0.0050 * g(fy, 0.10, 0.07) * g(fax, 0.058, 0.04)                                                  # jawline
    d += 0.0030 * g(fy, 0.03, 0.04) * g(fax, 0.0, 0.025) * front                                           # chin
    d += 0.0045 * g(fy, 0.085, 0.022) * g(fax, 0.058, 0.026)                                                # a crisp jaw ridge
    d += 0.0030 * g(fy, 0.15, 0.04) * g(fax, 0.074, 0.02)                                                   # sharp jaw angle
    d -= 0.0085 * g(fy, 0.040, 0.030) * g(fax, 0.055, 0.03)                                                 # carve under the jaw: a crisp jaw edge, no jowl
    W[:, 0] *= 1 + 0.04 * g(fy, 0.12, 0.08) * (W[:, 2] > -0.03)                                           # wider, squarer jaw
    W = W + Nn * d[:, None]
    axis = np.array([0.0, (M["mandible"][0][:, 2].min() + M["mandible"][0][:, 2].max()) / 2 - 0.035])
    # the scan's head is tipped forward, so its neck runs down and back: straighten it onto the body's neck axis below the jaw
    ss = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    jaw_y = M["mandible"][0][:, 1].min(); yy = np.linspace(jaw_y - 0.20, jaw_y + 0.03, 47); cz = []
    for y0 in yy:
        sl = (np.abs(W[:, 1] - y0) < 0.006) & (np.abs(W[:, 0]) < 0.09)
        cz.append((W[sl, 2].min() + W[sl, 2].max()) / 2 if sl.sum() > 3 else np.nan)
    cz = np.array(cz); good = ~np.isnan(cz); cz = np.interp(yy, yy[good], cz[good])
    dz = (axis[1] - np.interp(W[:, 1], yy, cz)) * ss((jaw_y + 0.02 - W[:, 1]) / 0.09)
    W[:, 2] += np.where(W[:, 1] < jaw_y + 0.02, dz, 0.0)
    # a thick neck, as on the male body: scaled out from the neck axis below the jaw, tapering to nothing at the jaw
    below = ss((jaw_y - 0.03 - W[:, 1]) / 0.08); kx = 1 + 0.40 * below
    kz = 1 + 0.0 * below   # depth unchanged: the back of the neck stays a straight line, nothing juts out behind
    W[:, 0] = axis[0] + (W[:, 0] - axis[0]) * kx; W[:, 2] = axis[1] + (W[:, 2] - axis[1]) * kz
    # no double chin: tuck the throat in under the jaw, so the jaw line and chin stand clear of the neck
    tuck = g(W[:, 1], jaw_y - 0.008, 0.016) * ss((W[:, 2] - axis[1]) / 0.03) * g(W[:, 0], 0, 0.08)
    W[:, 2] -= 0.030 * tuck; W[:, 1] += 0.012 * g(W[:, 1], jaw_y - 0.005, 0.02) * ss((W[:, 2] - axis[1]) / 0.03) * g(W[:, 0], 0, 0.06)   # and lift the fold under the chin
    # a straight neck: the back of the neck runs vertically down from the nape instead of bowing in and out
    yy2 = np.linspace(jaw_y - 0.17, jaw_y + 0.03, 41); zb2 = []
    for y0 in yy2:
        sl = (np.abs(W[:, 1] - y0) < 0.005) & (np.abs(W[:, 0]) < 0.05); zb2.append(W[sl, 2].min() if sl.any() else np.nan)
    zb2 = np.array(zb2); okb = ~np.isnan(zb2); zb2 = np.interp(yy2, yy2[okb], zb2[okb]); zb2 = np.convolve(np.pad(zb2, 2, mode="edge"), np.ones(5) / 5, mode="valid")
    z_nape = zb2[-1]
    W[:, 2] += (z_nape - np.interp(W[:, 1], yy2, zb2)) * ss((jaw_y + 0.03 - W[:, 1]) / 0.03) * (W[:, 1] < jaw_y + 0.03)
    rad = np.hypot(W[:, 0] - axis[0], W[:, 2] - axis[1])
    ym = M["mandible"][0][:, 1].min() - cut_below_jaw
    rmax = radius - 0.0 * np.clip(M["mandible"][0][:, 1].min() - W[:, 1], 0, 0.09)   # the neck skin narrows towards its lower edge, so no shoulder-slope flange is left
    ok = (W[:, 1] > ym) & ((W[:, 1] > M["mandible"][0][:, 1].min() - 0.02) | (rad < rmax))
    tri = I[ok[I].all(1)]
    # drop the near-horizontal shelves of the scan's shoulder slope below the jaw (they cut into ragged flanges): keep the neck
    fn0 = np.cross(W[tri[:, 1]] - W[tri[:, 0]], W[tri[:, 2]] - W[tri[:, 0]]); ny = fn0[:, 1] / np.maximum(np.linalg.norm(fn0, axis=1), 1e-12)
    low = W[tri][:, :, 1].mean(1) < M["mandible"][0][:, 1].min() - 0.015
    wide = np.abs(W[tri][:, :, 0]).mean(1) > 0.05   # only the shoulder slopes to the sides; the front of the throat stays
    tri = tri[~(low & wide & (ny > 0.6))]
    used = np.unique(tri); remap = -np.ones(len(W), np.int64); remap[used] = np.arange(len(used))
    V, T = W[used], remap[tri]
    N = None
    for _ in range(levels):
        V, N, T = sub.loop(V, T); V = V.astype(np.float64); T = T.astype(np.int64)
    fn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V)
    for c in range(3): np.add.at(N, T[:, c], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
    print("head_surface", len(V), "verts", len(T), "tris; scale", round(s, 5), "x-fit", round(sx, 3), "y", V[:, 1].min().round(3), V[:, 1].max().round(3), "x", V[:, 0].min().round(3), V[:, 0].max().round(3))
    V, N, T = V.astype(np.float32), N.astype(np.float32), T.astype(np.uint32)
    pts = np.concatenate([V.ravel().view(np.uint8), N.ravel().view(np.uint8), T.ravel().view(np.uint8)]).tobytes(); nb = V.size * 4
    g = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"name": "head_surface", "mesh": 0}],
         "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1}, "indices": 2}]}], "buffers": [{"byteLength": len(pts)}],
         "bufferViews": [{"buffer": 0, "byteOffset": 0, "byteLength": nb}, {"buffer": 0, "byteOffset": nb, "byteLength": nb}, {"buffer": 0, "byteOffset": 2 * nb, "byteLength": T.size * 4}],
         "accessors": [{"bufferView": 0, "componentType": 5126, "count": len(V), "type": "VEC3", "min": V.min(0).tolist(), "max": V.max(0).tolist()},
                       {"bufferView": 1, "componentType": 5126, "count": len(V), "type": "VEC3"}, {"bufferView": 2, "componentType": 5125, "count": T.size, "type": "SCALAR"}]}
    js = json.dumps(g, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4); pts += b"\0" * (-len(pts) % 4)
    open(out, "wb").write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(pts)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(pts), 0x004E4942) + pts)

if __name__ == "__main__": main(*sys.argv[1:4])
