---
title: "HDRI & PBR Material Preview"
date: 2026-12-11
lastmod: 2026-12-11
description: "Preview a PBR material on a sphere with an HDRI environment. Drop base color, normal, roughness, metalness and AO maps; all local."
tags: [pbr material preview, hdri viewer, texture preview, roughness metalness, environment map, game dev tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "hdri-pbr-preview"
faq:
  - q: "Which HDRI formats are supported?"
    a: "Radiance .hdr. EXR is not decoded by this preview; convert it to .hdr first."
  - q: "Why is the material too dark?"
    a: "The environment may be dim or the exposure low. Raise exposure, and check that the base color is not nearly black."
  - q: "Can I preview a full model instead of a sphere?"
    a: "Use the GLB viewer for models. This page is intentionally a material test: a sphere removes shape and UV distractions."
related: [glb-viewer, model-thumbnail, texture-channel-packer, normal-map-generator]
---
A roughness map can look correct in an image editor and wrong on a model. This preview puts your maps on a sphere under a real environment, so you can judge highlights, metal response and normal direction before importing into the engine.

<!--more-->

{{< hdri-pbr-preview >}}

## What it does

- Base color, normal, roughness, metalness and AO maps
- HDRI environment upload (.hdr)
- Roughness and metalness multipliers
- Exposure control
- Auto-rotate and PNG export

## Good to know

- Maps are interpreted as glTF-style: base color and emissive in sRGB, data maps in linear.
- If the surface looks upside down, check the normal map convention (OpenGL vs DirectX) and the green channel.
- AO maps use the second UV set in glTF; this preview applies the first UV set for simplicity.
- A 4K HDRI is a large download. Use a 1K or 2K environment for quick checks.
