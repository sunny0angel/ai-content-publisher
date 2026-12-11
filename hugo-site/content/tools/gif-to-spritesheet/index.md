---
title: "GIF to Sprite Sheet Converter"
date: 2026-12-11
lastmod: 2026-12-11
description: "Decode an animated GIF and lay every frame out on one sprite sheet, with a JSON frame map for your engine. Runs locally."
tags: [gif to spritesheet, gif to sprite sheet, sprite sheet converter, game animation, 2d game assets, gif frames]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "gif-to-spritesheet"
faq:
  - q: "Are transparent frames supported?"
    a: "Yes. The sheet keeps alpha, and disposal methods are applied so frames do not smear into each other."
  - q: "Why are some frames offset?"
    a: "GIF frames can be smaller than the canvas and stored with a top/left offset. The tool composites them at the correct position."
  - q: "Can I import the JSON into Unity or Godot?"
    a: "The JSON is a plain frame map, not an engine-specific format. A few lines of script are enough to slice the sheet; Unity’s Sprite Editor and Godot’s AtlasTexture can also import the PNG directly."
related: [sprite-sheet-packer, image-compressor, image-converter, glb-viewer]
---
GIF is a convenient way to receive effects and character animations, but engines want a texture atlas. This tool decodes every frame, respects the GIF disposal method, and produces a PNG sheet plus a JSON map with frame positions and delays.

<!--more-->

{{< gif-to-spritesheet >}}

## What it does

- Frame compositing with disposal 0–3
- Automatic or fixed column count
- Padding and 50%/100%/200% scale
- PNG sprite sheet
- JSON with frame x, y, width, height and delay

## Good to know

- Very long GIFs can exceed texture size limits. Reduce scale or split into several sheets.
- The JSON uses the same frame order as the GIF. Check whether your engine expects top-left or bottom-left origin.
- GIF has a limited palette; gradients may show banding that was already in the source.
- For a manually arranged atlas from loose PNGs, use the sprite sheet packer instead.
