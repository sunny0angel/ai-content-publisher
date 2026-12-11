---
title: "GLB Optimizer (Meshopt & Textures)"
date: 2026-12-11
lastmod: 2026-12-11
description: "Shrink a GLB locally: dedupe, prune, weld, downscale textures and apply Meshopt compression. Draco and KTX2 inputs are decoded first."
tags: [glb optimizer, glb compressor, meshopt, gltf optimize, texture downscale, game asset optimization]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-optimizer"
faq:
  - q: "Does it keep animations?"
    a: "Yes. Animations are preserved, and you can optionally resample them to reduce keyframe count."
  - q: "Why did the file grow?"
    a: "Textures may already be compressed, or Meshopt was off. The tool compares against the original and refuses to download a larger file."
  - q: "Is Draco supported for output?"
    a: "Draco input is decoded, but output uses Meshopt. Draco encoding requires a heavy native encoder that is not reliable in the browser."
related: [glb-viewer, glb-batch-report, texture-channel-packer, 3d-converter]
---
A 30 MB GLB is fine on a workstation and painful on a headset. This tool removes duplicate data, prunes unused nodes, welds vertices, downsizes textures and applies Meshopt compression — then shows the real before/after size.

<!--more-->

{{< glb-optimizer >}}

## What it does

- Dedupe, prune, weld and optional flatten
- Texture downscale to 4096, 2048, 1024 or 512
- Meshopt geometry compression with quantization
- Animation resampling
- Before/after size and texture count

## Good to know

- Meshopt output needs EXT_meshopt_compression support. Three.js and Babylon.js support it; some Unity and Unreal importers do not. Test in your engine.
- Flattening merges static meshes and breaks skinned hierarchies. Use it for props and environments, not characters.
- Downscaling textures is often the biggest win, but it is irreversible in the output. Keep the original.
- If the optimized file is larger, nothing is downloaded. Lower the texture size or enable Meshopt.
