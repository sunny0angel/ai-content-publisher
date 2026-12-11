---
title: "Normal Map Generator from Height"
date: 2026-12-11
lastmod: 2026-12-11
description: "Turn a grayscale height map into a tangent-space normal map with adjustable strength and OpenGL/DirectX convention. Runs locally."
tags: [normal map generator, height to normal, normal map from image, game texture, DirectX normal map, OpenGL normal map]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "normal-map-generator"
faq:
  - q: "Which convention should I choose?"
    a: "If the lighting looks inverted on one axis, switch between OpenGL and DirectX. Unity and glTF typically use OpenGL (+Y); Unreal uses DirectX (−Y)."
  - q: "Why is my normal map noisy?"
    a: "The source height map contains high-frequency detail or JPEG noise. Blur it slightly before generating, or lower the strength."
  - q: "Can I use this for baked normals?"
    a: "No. Baking transfers curvature from a high-poly mesh; this tool only derives slopes from a height image."
related: [texture-channel-packer, seamless-texture-preview, hdri-pbr-preview, image-filter]
---
A normal map adds surface detail without adding polygons. If you only have a height or bump map, this tool converts it with a Sobel filter and lets you flip the green channel for DirectX or OpenGL.

<!--more-->

{{< normal-map-generator >}}

## What it does

- Sobel edge detection with wrap-around edges
- Strength 1–10
- OpenGL (+Y) and DirectX (−Y) conventions
- Output 512, 1024, 2048 or original size
- 8-bit PNG in tangent space

## Good to know

- Height maps should be grayscale and reasonably smooth. Noise produces noisy normals; blur the source first.
- DirectX and OpenGL differ in the green channel. Unity typically uses OpenGL-style, Unreal uses DirectX-style; check your engine.
- This is a detail normal map, not a baked high-poly to low-poly normal. For baking, use Blender, Substance or Marmoset.
- Edges wrap around, so the result tiles correctly if the height map is seamless.
