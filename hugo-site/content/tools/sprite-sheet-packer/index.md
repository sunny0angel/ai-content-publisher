---
title: "Sprite Sheet Packer (Atlas)"
date: 2026-12-11
lastmod: 2026-12-11
description: "Pack loose sprites into one atlas with a shelf packer. Export a PNG plus a JSON frame map for Unity, Godot, Phaser or your own engine."
tags: [sprite sheet packer, texture atlas, sprite atlas generator, game assets, 2d game tools, atlas json]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "sprite-sheet-packer"
faq:
  - q: "Does it support rotation or trimming?"
    a: "No. Sprites are packed upright at their original size (unless wider than the atlas). Rotating or trimming changes UVs and needs engine support."
  - q: "Which JSON format is produced?"
    a: "A simple map: image, width, height and a frames array with name, x, y, w, h. It is easy to adapt to Unity, Godot, Phaser or a custom loader."
  - q: "Why is the atlas height not a power of two?"
    a: "Choose \"Power of two: Yes\" to round it up. Some older GPUs and compressed texture formats require it."
related: [gif-to-spritesheet, image-compressor, bitmap-font-generator, image-converter]
---
Every separate texture is another draw call. Packing sprites into one atlas lets the engine batch them. Drop the PNGs, choose a maximum width and padding, and get a compact sheet with a frame map.

<!--more-->

{{< sprite-sheet-packer >}}

## What it does

- Shelf packing sorted by height
- Max width 1024, 2048 or 4096
- Optional power-of-two height
- Padding between sprites
- PNG atlas + JSON with name, x, y, width, height
- Occupancy readout

## Good to know

- Shelf packing is fast and predictable, not optimal. For hundreds of sprites, a dedicated packer may fit more.
- Sprites wider than the maximum width are scaled down; check the output before shipping.
- Trim transparent borders before packing to improve occupancy.
- Keep frame names unique — the JSON map uses file names as keys.
