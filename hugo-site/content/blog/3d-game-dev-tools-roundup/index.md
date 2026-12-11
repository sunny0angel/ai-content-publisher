---
title: "17 Browser Tools for 3D and Game Asset Work"
date: 2026-12-11
lastmod: 2026-12-11
description: "Inspect, convert, optimize and preview GLB, glTF, VRM, textures, sprites and game audio entirely in your browser. Seventeen local tools for 3D and game asset pipelines — no uploads, no accounts."
tags: [3D tools, game development, GLB, glTF, VRM, texture tools, browser tools, privacy]
categories: ["AI Tools"]
images:
  featured_image: "/images/blog-3d-tools-roundup.jpg"
draft: false
authors: ["AI Forward"]
slug: "3d-game-dev-tools-roundup"
---

> **Featured image:** The GLB inspector rendering a test model locally in the browser. Screenshot by AI Forward.

3D work has a privacy problem that PDF work does not. An unreleased character, a client's product scan, a VRM avatar under NDA — these are files you cannot casually drop into a random online converter. Yet the browser can now do most of the inspection and conversion work that used to require opening Blender, Unity or a desktop utility.

We built **17 tools for 3D and game asset pipelines** that run entirely in the tab. They share one local 3D engine, load it only when needed, and never send a model to a server. This article explains what each one is for, where the limits are, and how they fit together.

## The full set at a glance

| Job | Tool |
|---|---|
| See what is inside a GLB | [GLB / glTF Viewer](/tools/glb-viewer/) |
| Audit a folder of models | [GLB Batch Inspector](/tools/glb-batch-report/) |
| Check a VRM avatar | [VRM Avatar Inspector](/tools/vrm-inspector/) |
| Compare against a device budget | [Avatar Budget Calculator](/tools/avatar-budget-calculator/) |
| Convert between formats | [3D Converter](/tools/3d-converter/) |
| Render a thumbnail | [3D Model Thumbnail](/tools/model-thumbnail/) |
| Shrink a GLB | [GLB Optimizer](/tools/glb-optimizer/) |
| Pack ORM / MRA maps | [Texture Channel Packer](/tools/texture-channel-packer/) |
| Check tiling seams | [Seamless Texture Preview](/tools/seamless-texture-preview/) |
| Make a normal map | [Normal Map Generator](/tools/normal-map-generator/) |
| Preview a PBR material | [HDRI & PBR Preview](/tools/hdri-pbr-preview/) |
| GIF to frames | [GIF to Sprite Sheet](/tools/gif-to-spritesheet/) |
| Pack an atlas | [Sprite Sheet Packer](/tools/sprite-sheet-packer/) |
| Build a bitmap font | [Bitmap Font Generator](/tools/bitmap-font-generator/) |
| Trim game audio | [Audio Trimmer & Loop](/tools/audio-trimmer/) |
| Catch UI breaks early | [Pseudo-Localization](/tools/pseudo-localization/) |
| Convert rotations and vectors | [3D Math Converter](/tools/3d-math-converter/) |

## 1. Inspect before you import

The most expensive mistake in a 3D pipeline is discovering a problem after import. A model with five 4K textures and 180 bones looks fine on a workstation and fails on a Quest. The [GLB viewer](/tools/glb-viewer/) renders the file and reports the numbers that decide performance: triangles, vertices, meshes, draw calls, materials, texture sizes, estimated texture memory, bones, morph targets and animation clips.

Two details make it more useful than a plain viewer. First, it detects extensions: Draco, KTX2, Meshopt and the rest, so you know whether the file depends on a decoder your engine may not have. Second, it warns about the usual traps — more than 100k triangles, a texture above 2048 px, meshes without UVs, too many materials, too many bones.

For an outsourced batch, the [batch inspector](/tools/glb-batch-report/) runs the same checks over many files and exports a CSV. That turns "please review these 40 assets" into a table you can sort by triangle count or texture memory. A file that fails to parse becomes an error row instead of stopping the batch.

VRM deserves its own tool because it carries more than geometry: metadata, a humanoid bone map, expressions and spring bones. The [VRM inspector](/tools/vrm-inspector/) reads those structures, renders the avatar, and writes a JSON report. It handles VRM 0.x and VRM 1.0. It does **not** read VRChat SDK components inside a `.unitypackage` — that is a different format and a different problem.

Once you have the numbers, the [avatar budget calculator](/tools/avatar-budget-calculator/) compares them with reference targets for Quest 2, Quest 3, mobile, PC VR and the browser. The targets are practical guidance, not official platform limits; texture memory and draw calls usually matter more than triangles alone.

## 2. Convert without a DCC round trip

Outsourcers deliver FBX, marketplaces want GLB, and iOS AR wants USDZ. The [3D converter](/tools/3d-converter/) reads GLB, glTF, FBX, OBJ, STL and PLY, and writes GLB, embedded glTF or USDZ. A scene preview lets you confirm orientation and scale before exporting.

The honest caveats matter more here than anywhere else. FBX support is broad but imperfect: materials, embedded textures and transform animations often survive, complex rigs may not. USDZ export is for static meshes and materials; skinned meshes and animations are not supported by the browser exporter. An embedded `.gltf` is larger than GLB because images become data URIs.

The [thumbnail renderer](/tools/model-thumbnail/) is the other half of asset delivery. Pick an angle, a background and a square resolution, and get a clean PNG for a store listing, a documentation page or a review deck. It uses neutral studio lighting, not your game lighting — for a beauty shot under an HDRI, use the PBR preview.

## 3. Shrink the asset, not just the triangle count

The [GLB optimizer](/tools/glb-optimizer/) is the tool we use most. It removes duplicate data, prunes unused nodes, welds vertices, optionally resamples animations, downsizes textures and applies Meshopt compression. On a 3.6 MB test model with five 2K textures, 1024 px textures plus Meshopt brought it to about 850 KB — a 77% reduction.

Two limits are worth stating plainly. The output uses `EXT_meshopt_compression`; Three.js and Babylon.js support it, but some Unity and Unreal importers do not, so test in the target engine. And Draco **input** is decoded, but Draco **output** is not offered: reliable Draco encoding needs a heavier native encoder than we can ship in a browser tab.

Textures are usually the biggest win, and they have their own small tools. The [channel packer](/tools/texture-channel-packer/) combines occlusion, roughness and metalness into one RGBA image — the ORM layout glTF expects, with an MRA preset for other pipelines. The [seamless preview](/tools/seamless-texture-preview/) offsets the tiling by 50% and scores edge mismatch so you see seams before they reach a floor. The [normal map generator](/tools/normal-map-generator/) turns a height map into tangent-space normals with OpenGL or DirectX green-channel convention.

For material authoring, the [HDRI & PBR preview](/tools/hdri-pbr-preview/) puts base color, normal, roughness, metalness and AO on a sphere under a real environment. It is deliberately a sphere: no shape or UV distractions, just the maps.

## 4. The 2D and audio side of a game

Not every asset is a mesh. The [GIF to sprite sheet](/tools/gif-to-spritesheet/) tool decodes every frame with the GIF disposal method respected, then writes a PNG sheet and a JSON frame map. The [sprite sheet packer](/tools/sprite-sheet-packer/) does the same for loose PNGs with a shelf packer, padding, power-of-two output and an occupancy readout. Both JSON files are plain frame maps, easy to adapt to Unity, Godot, Phaser or a custom loader.

The [bitmap font generator](/tools/bitmap-font-generator/) renders a system font into a white-on-transparent atlas and writes a BMFont `.fnt`. It is a classic bitmap font, not SDF: sharp at the size you render, not at every size. For Latin UI it is usually enough; for CJK, generate only the characters the game uses.

Game audio rarely arrives at the right length. The [audio trimmer](/tools/audio-trimmer/) shows the waveform, lets you set start and end, previews the loop and exports a 16-bit WAV with a short fade. It is not a DAW, but it handles the "this footstep is 0.2 seconds inside a three-minute file" problem.

Finally, the [pseudo-localization generator](/tools/pseudo-localization/) is a QA tool, not a translation tool. It accents and expands UI strings by 30–40%, so truncated buttons, hardcoded English and concatenated sentences show up before you pay a translator. JSON mode transforms values while leaving keys and numbers untouched.

## 5. The small math tool you keep reopening

The [3D math converter](/tools/3d-math-converter/) keeps Euler angles, quaternions and axis-angle in sync, and adds vector dot, cross, length and normalization. It uses XYZ Euler order, the three.js default; Unity uses ZXY and Unreal uses ZYX, so convert quaternions rather than Euler triples when moving between engines.

## The honest limitations

- **The first 3D page loads about 1 MB of engine.** After that, the same tab reuses it. This is why the tools are separate pages rather than one giant app.
- **Browser memory is the real limit.** A 200 MB model may work on a desktop and fail on a phone. The tools warn above 50 MB, but they cannot exceed the device.
- **Meshopt is not universal.** Test the optimized GLB in your engine before shipping.
- **FBX and USDZ are best-effort.** Complex rigs, custom shaders and compressed textures may not survive.
- **VRM inspection is not VRChat rank calculation.** VRChat ranks depend on SDK components and current thresholds.
- **No KTX2 encoding yet.** KTX2 input is decoded in the viewer; encoding needs a large WASM encoder and is not offered as a one-click tool.

## Frequently Asked Questions

{{< faq-schema >}}
[
  {"q": "Are my 3D models uploaded to a server?", "a": "No. Every tool reads the file with the browser's File API and processes it in the tab. The site has no backend endpoint for model data. The first visit downloads the 3D engine itself, not your asset."},
  {"q": "Which formats can the converter read and write?", "a": "It reads GLB, glTF, FBX, OBJ, STL and PLY, and writes GLB, embedded glTF or USDZ. FBX and USDZ are best-effort: always verify materials and animations in the target engine."},
  {"q": "Does the optimizer support Draco output?", "a": "No. Draco input is decoded, but output uses Meshopt compression plus quantization. Draco encoding requires a heavier native encoder that is not reliable in a browser tab."},
  {"q": "Can I inspect a VRM avatar without uploading it?", "a": "Yes. The VRM inspector reads VRM 0.x and VRM 1.0 metadata, humanoid bones, expressions, spring bones and performance stats locally, and can export a JSON report."},
  {"q": "Do these tools work on mobile?", "a": "The 2D tools and small GLB inspection work on modern phones. Large models and texture-heavy scenes are limited by mobile memory; use a desktop browser for assets over 100 MB."},
  {"q": "Why are the tools split across many pages?", "a": "Each page loads only the libraries it needs. A sprite sheet tool should not download a 3D engine, and a texture packer should not download a VRM parser. Splitting keeps every page fast and the bundle honest."}
]
{{< /faq-schema >}}

## Where to start

If you have one model and want to know whether it is ready, open the [GLB viewer](/tools/glb-viewer/). If you have a folder, use the [batch inspector](/tools/glb-batch-report/). If the file is too heavy, run it through the [optimizer](/tools/glb-optimizer/), then check the result in the viewer again.

The whole [tools hub](/tools/) now groups 83 browser tools by job: 3D and game assets, PDF, comparison, developer, image, audio, video and everyday math. All of them share the same rule: the file stays on your machine.
