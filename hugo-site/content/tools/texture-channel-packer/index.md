---
title: "Texture Channel Packer (ORM / MRA)"
date: 2026-12-11
lastmod: 2026-12-11
description: "Pack AO, roughness and metalness maps into one RGBA texture for glTF ORM or MRA workflows. Runs locally in your browser."
tags: [texture channel packing, ORM texture, MRA texture, glTF texture, roughness metalness, game dev tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "texture-channel-packer"
faq:
  - q: "What is an ORM texture?"
    a: "Occlusion, Roughness and Metalness packed into R, G and B. It is the layout glTF’s metallic-roughness material expects when a single texture drives all three maps."
  - q: "Can I pack normal maps or base color?"
    a: "No. This tool is for single-channel data masks. Normal maps need three vector channels and base color needs sRGB data; packing them loses information."
  - q: "Does packing change image quality?"
    a: "Channels are copied at 8-bit precision and the output is PNG, so there is no JPEG loss. If the inputs are different sizes, smaller ones are rescaled."
related: [seamless-texture-preview, normal-map-generator, glb-optimizer, image-compressor]
---
glTF stores occlusion, roughness and metalness in the red, green and blue channels of a single texture. Instead of shipping three grayscale files, pack them into one RGBA image — fewer texture binds, less memory, and the layout the spec expects.

<!--more-->

{{< texture-channel-packer >}}

## What it does

- ORM preset: R = occlusion, G = roughness, B = metalness
- MRA preset: R = metalness, G = roughness, B = occlusion
- Optional alpha channel from a fourth map
- Output capped at 512, 1024, 2048, 4096 or original size
- PNG output with transparency support

## Good to know

- Empty channels are filled with white (255). That means no occlusion and maximum roughness — supply every channel you need.
- All inputs are scaled to the same size; the largest image decides the base dimensions.
- For glTF, keep occlusion in R, roughness in G and metalness in B. Unity HDRP and Unreal use different mask layouts, so choose the preset your shader expects.
- Compress the packed PNG with the image compressor if the file must be small.
