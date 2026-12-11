---
title: "GIF 转精灵表"
date: 2026-12-11
lastmod: 2026-12-11
description: "解码动态 GIF，把所有帧排到一张精灵表上，并生成引擎可用的 JSON 帧表。"
tags: [GIF 转精灵表, GIF 转序列帧, 精灵表转换, 2D 游戏, 游戏动画素材]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "gif-to-spritesheet"
faq:
  - q: "支持透明帧吗？"
    a: "支持。精灵表保留 alpha，并应用 disposal 规则，帧与帧不会互相拖影。"
  - q: "为什么有些帧位置偏移？"
    a: "GIF 的帧可能小于画布并带左上偏移。工具会按正确位置合成。"
  - q: "JSON 能直接给 Unity 或 Godot 用吗？"
    a: "它是通用帧表，不是引擎专属格式。几行脚本即可切图；Unity 的 Sprite Editor 和 Godot 的 AtlasTexture 也能直接使用 PNG。"
related: [sprite-sheet-packer, image-compressor, image-converter, glb-viewer]
---
GIF 是接收特效和角色动画的方便格式，但引擎需要图集。这个工具解码每一帧、遵循 GIF 的 disposal 规则，输出 PNG 精灵表和带位置与延迟的 JSON 映射。

<!--more-->

{{< gif-to-spritesheet >}}

## 功能

- 支持 disposal 0–3 的帧合成
- 自动或固定列数
- 间距与 50%/100%/200% 缩放
- PNG 精灵表
- 包含 x、y、宽、高和延迟的 JSON

## 使用提示

- 超长 GIF 可能超过纹理尺寸上限，请降低缩放或拆成多张。
- JSON 帧顺序与 GIF 一致。请确认引擎使用左上还是左下原点。
- GIF 调色板有限，原本存在的渐变断带会保留。
- 要把散图手动排成图集，请用精灵表打包器。
