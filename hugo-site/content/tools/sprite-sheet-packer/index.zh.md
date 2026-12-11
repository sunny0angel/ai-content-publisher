---
title: "精灵表打包器（图集）"
date: 2026-12-11
lastmod: 2026-12-11
description: "用货架算法把散图打包成一张图集，导出 PNG 和 JSON 帧表，可用于 Unity、Godot、Phaser 或自研引擎。"
tags: [精灵表打包, 纹理图集, 图集生成器, 2D 游戏, 游戏素材, 图集 JSON]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "sprite-sheet-packer"
faq:
  - q: "支持旋转或裁剪吗？"
    a: "不支持。精灵按原始尺寸正立打包（超过图集宽度除外）。旋转和裁剪会改变 UV，需要引擎配合。"
  - q: "生成什么 JSON 格式？"
    a: "简单结构：image、width、height，以及包含 name、x、y、w、h 的 frames 数组，容易适配 Unity、Godot、Phaser 或自研加载器。"
  - q: "为什么图集高度不是 2 的幂？"
    a: "选择「2 的幂：是」会向上取整。部分旧 GPU 和压缩纹理格式要求如此。"
related: [gif-to-spritesheet, image-compressor, bitmap-font-generator, image-converter]
---
每多一张独立贴图就多一次 draw call。把精灵打包进一张图集，引擎才能合批。放入 PNG，设置最大宽度和间距，就能得到带帧表的紧凑图集。

<!--more-->

{{< sprite-sheet-packer >}}

## 功能

- 按高度排序的货架打包
- 最大宽度 1024 / 2048 / 4096
- 高度可选 2 的幂
- 精灵之间的间距
- PNG 图集 + 含名称、x、y、宽、高的 JSON
- 占用率显示

## 使用提示

- 货架打包快速可预测，但不是最优。数百张精灵时专用打包器可能更紧凑。
- 超过最大宽度的精灵会被缩小，发布前请检查。
- 打包前裁掉透明边能提升占用率。
- 帧名请保持唯一——JSON 以文件名为键。
