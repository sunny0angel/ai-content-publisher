---
title: "GLB / glTF Viewer & Inspector"
date: 2026-12-11
lastmod: 2026-12-11
description: "Open a GLB or glTF and inspect triangles, materials, texture memory, bones, morph targets, animations and Draco/KTX2 extensions. Never uploaded."
tags: [glb viewer, gltf viewer, 3d model inspector, glb stats, Draco viewer, ktx2 viewer, game dev tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-viewer"
faq:
  - q: "Are my models uploaded?"
    a: "No. The file is read and rendered in this tab. Only the first visit downloads the engine from this site."
  - q: "Why is my model black?"
    a: "It may have no material, no lights baked into the material, or a texture that failed to decode. Check the material and texture list, and try wireframe mode."
  - q: "Can it open FBX or OBJ?"
    a: "This page is for GLB and glTF. Use the 3D converter to turn FBX, OBJ, STL or PLY into GLB first."
related: [glb-batch-report, glb-optimizer, model-thumbnail, vrm-inspector]
---
Before a model goes into Unity, Unreal or a WebXR scene, you need to know what is inside it. This viewer renders the file and reports the numbers that decide performance: triangles, vertices, draw calls, materials, texture sizes and memory, bones, morph targets and animation clips.

<!--more-->

{{< glb-viewer >}}

## What it does

- Local rendering with orbit, wireframe and auto-rotate
- Triangle, vertex, mesh and draw-call counts
- Material and texture inventory with estimated texture memory
- Bones, skinned meshes and morph targets
- Animation clips with durations and playback
- Draco, KTX2 and other extension detection
- Warnings for high poly counts, oversized textures and missing UVs

## Good to know

- The first load downloads the 3D engine (about 1 MB). After that, the same tab reuses it.
- Draco and KTX2 are decoded locally. Password-protected or corrupted files cannot be opened.
- Texture memory is an estimate: width × height × 4 bytes × 1.33 for mipmaps, before GPU compression.
- The viewer is a diagnostic tool, not a renderer. Lighting is neutral studio light, not your game scene.
