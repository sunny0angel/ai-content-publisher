---
title: "Bitmap Font Generator (BMFont)"
date: 2026-12-11
lastmod: 2026-12-11
description: "Render a bitmap font atlas and a BMFont .fnt file from any system font. White glyphs on transparent PNG, ready for game engines."
tags: [bitmap font generator, bmfont, font atlas, game font, sprite font, game dev tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "bitmap-font-generator"
faq:
  - q: "Is this a signed-distance-field font?"
    a: "No. It is a classic bitmap font atlas. SDF fonts stay sharp at any size but need a different generator and shader."
  - q: "Why do some glyphs look clipped?"
    a: "Increase the padding or use a font with taller ascenders and descenders. The tool measures actual bounding boxes, but extreme glyphs may exceed the line height."
  - q: "Can I use a TTF I downloaded?"
    a: "Only if the font is installed in the operating system. Browsers cannot read an arbitrary TTF file without a font parser, so install it first or use a system font."
related: [pseudo-localization, sprite-sheet-packer, image-to-base64, glb-viewer]
---
Engines want fonts as a texture plus a metrics file, not a TTF. This tool renders your character set with a system font, packs the glyphs into a power-of-two atlas, and writes a BMFont .fnt describing every character.

<!--more-->

{{< bitmap-font-generator >}}

## What it does

- Any installed system font, with bold and italic
- Custom character set
- Adjustable size, padding and atlas width
- Variable-width glyphs with measured advance
- PNG atlas + BMFont text .fnt

## Good to know

- System fonts differ between Windows, macOS and Linux. For a reproducible build, pick a font that is installed on your build machine.
- The atlas is white on transparent. Tint it in the engine or shader.
- BMFont text format is supported by Unity, Godot, Phaser, LibGDX, Cocos and many custom loaders.
- For Japanese or Chinese, the glyph count explodes. Generate only the characters your game uses, or use a dynamic font at runtime.
