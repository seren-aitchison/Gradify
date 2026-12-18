#!/usr/bin/env python3
"""Smooth the coarse muscle and skin meshes of an anatomy GLB with one level of Loop subdivision (4x the triangles,
rounder silhouettes, no faceting), keeping every node, name and transform. Input is an uncompressed GLB made with
  npx gltfpack@1.3.0 -i anatomy-<sex>.glb -o plain.glb -noq -kn
Usage: subdivide-anatomy.py plain.glb catalog.json out.glb [max_tris]
Then compress: npx gltfpack@1.3.0 -i out.glb -o anatomy-<sex>-smooth.glb -cc -kn -vpf -vn 10 (float positions: quantised ones make gltfpack wrap meshes in unnamed nodes)   (scripts/build-anatomy-smooth.sh)"""
import json, struct, sys, re
import numpy as np

def read_glb(path):
    f = open(path, "rb").read(); l = struct.unpack("<I", f[12:16])[0]
    j = json.loads(f[20:20 + l]); off = 20 + l + 8
    return j, f[off:]

def arr(j, b, i):
    a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]
    dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16}[a["componentType"]]
    n = {"SCALAR": 1, "VEC3": 3}[a["type"]]
    o = v.get("byteOffset", 0) + a.get("byteOffset", 0)
    return np.frombuffer(b, dt, a["count"] * n, o).reshape(-1, n).copy()

def loop(P, F):
    # weld by position so seams in the file don't open up
    key = np.round(P / 1e-6).astype(np.int64)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    V = P[first].astype(np.float64); F = inv.reshape(-1)[F.reshape(-1)].reshape(-1, 3)
    F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    n = len(V)
    E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); opp = np.concatenate([F[:, 2], F[:, 0], F[:, 1]])
    Es = np.sort(E, axis=1); code = Es[:, 0].astype(np.int64) * n + Es[:, 1]
    uc, eidx, cnt = np.unique(code, return_inverse=True, return_counts=True)
    ne = len(uc); ea = (uc // n); eb = (uc % n)
    # sum of opposite vertices per edge (used when the edge has exactly two faces)
    osum = np.zeros((ne, 3)); np.add.at(osum, eidx, V[opp])
    manifold = cnt == 2
    EP = np.where(manifold[:, None], 0.375 * (V[ea] + V[eb]) + 0.125 * osum, 0.5 * (V[ea] + V[eb]))
    # old vertices: interior (every edge shared by two faces) get the Loop weights; others stay put
    bad = np.zeros(n, bool); np.logical_or.at(bad, ea, ~manifold); np.logical_or.at(bad, eb, ~manifold)
    nsum = np.zeros((n, 3)); val = np.zeros(n)
    np.add.at(nsum, ea, V[eb]); np.add.at(nsum, eb, V[ea]); np.add.at(val, ea, 1); np.add.at(val, eb, 1)
    beta = np.where(val > 3, 3.0 / (8 * np.maximum(val, 1)), 3.0 / 16)
    NV = (1 - val * beta)[:, None] * V + beta[:, None] * nsum
    NV = np.where(bad[:, None] | (val == 0)[:, None], V, NV)
    out = np.concatenate([NV, EP])
    # each face -> 4; edge midpoint index = n + edge id
    m = len(F); e01 = n + eidx[:m]; e12 = n + eidx[m:2 * m]; e20 = n + eidx[2 * m:]
    a, b, c = F[:, 0], F[:, 1], F[:, 2]
    NF = np.concatenate([np.stack([a, e01, e20], 1), np.stack([b, e12, e01], 1), np.stack([c, e20, e12], 1), np.stack([e01, e12, e20], 1)])
    # smooth normals, area weighted
    fn = np.cross(out[NF[:, 1]] - out[NF[:, 0]], out[NF[:, 2]] - out[NF[:, 0]])
    N = np.zeros_like(out)
    for k in range(3): np.add.at(N, NF[:, k], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
    return out.astype(np.float32), N.astype(np.float32), NF.astype(np.uint32)

def main(src, cat, dst, limit=24000):
    j, b = read_glb(src)
    system = {c["key"]: c["system"] for c in json.load(open(cat))}
    meshes = []; names = {}
    for nd in j["nodes"]:
        if "mesh" in nd: names[nd["mesh"]] = nd.get("name", "")
    tot0 = tot1 = 0
    for mi, m in enumerate(j["meshes"]):
        p = m["primitives"][0]; P = arr(j, b, p["attributes"]["POSITION"]); N = arr(j, b, p["attributes"]["NORMAL"]); I = arr(j, b, p["indices"]).reshape(-1)
        nm = names.get(mi, ""); k = nm if nm in system else re.sub(r"_\d+$", "", nm)
        tris = len(I) // 3; tot0 += tris
        if system.get(k) in ("muscles", "skin") and tris < limit:
            P, N, I = loop(P, I.reshape(-1, 3)); I = I.reshape(-1)
        tot1 += len(I) // 3
        meshes.append((P.astype(np.float32), N.astype(np.float32), I.astype(np.uint32)))
    blob = bytearray(); views = []; accs = []
    def add(data, target, comp, typ, minmax=None):
        while len(blob) % 4: blob.append(0)
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": data.nbytes, "target": target}); blob.extend(data.tobytes())
        a = {"bufferView": len(views) - 1, "componentType": comp, "count": int(len(data)) if typ != "SCALAR" else int(data.size), "type": typ}
        if minmax: a["min"], a["max"] = [float(x) for x in data.min(0)], [float(x) for x in data.max(0)]
        accs.append(a); return len(accs) - 1
    for m, (P, N, I) in zip(j["meshes"], meshes):
        m["primitives"][0]["attributes"] = {"NORMAL": add(N, 34962, 5126, "VEC3"), "POSITION": add(P, 34962, 5126, "VEC3", True)}
        m["primitives"][0]["indices"] = add(I, 34963, 5125, "SCALAR")
    j["bufferViews"], j["accessors"], j["buffers"] = views, accs, [{"byteLength": len(blob)}]
    js = json.dumps(j, separators=(",", ":")).encode(); js += b" " * (-len(js) % 4)
    while len(blob) % 4: blob.append(0)
    out = struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(blob), 0x004E4942) + blob
    open(dst, "wb").write(out); print(f"{tot0:,} -> {tot1:,} triangles")

if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 24000)
