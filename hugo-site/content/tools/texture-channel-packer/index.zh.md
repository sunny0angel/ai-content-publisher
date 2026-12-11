---
title: "贴图通道打包器（ORM / MRA）"
date: 2026-12-11
lastmod: 2026-12-11
description: "把 AO、粗糙度、金属度打包成一张 RGBA 贴图，适配 glTF 的 ORM / MRA 流程，全程本地处理。"
tags: [贴图通道打包, ORM 贴图, MRA 贴图, glTF 贴图, 粗糙度 金属度, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "texture-channel-packer"
faq:
  - q: "什么是 ORM 贴图？"
    a: "把遮蔽、粗糙度、金属度分别放进 R、G、B。这是 glTF 金属粗糙度材质用一张贴图驱动三种数据时的布局。"
  - q: "可以打包法线或基础色吗？"
    a: "不能。本工具用于单通道数据遮罩；法线需要三个向量通道，基础色需要 sRGB 色彩空间，打包会丢信息。"
  - q: "打包会损失画质吗？"
    a: "通道按 8 位精度复制，输出 PNG，不会产生 JPEG 压缩损失；输入尺寸不同时，小图会被缩放。"
related: [seamless-texture-preview, normal-map-generator, glb-optimizer, image-compressor]
---
glTF 把遮蔽、粗糙度和金属度放在同一张贴图的 R、G、B 通道里。与其交付三张灰度图，不如打包成一张 RGBA——减少纹理绑定、节省显存，也符合规范布局。

<!--more-->

{{< texture-channel-packer >}}

## 功能

- ORM 预设：R=遮蔽、G=粗糙度、B=金属度
- MRA 预设：R=金属度、G=粗糙度、B=遮蔽
- 可用第四张贴图生成 alpha 通道
- 输出支持 512 / 1024 / 2048 / 4096 或原始尺寸
- 支持透明通道的 PNG

## 使用提示

- 空通道会填白（255），表示无遮蔽、粗糙度最大；需要的通道务必都放入贴图。
- 所有输入会缩放到同一尺寸，以最大图片为基准。
- glTF 约定遮蔽=R、粗糙度=G、金属度=B；Unity HDRP 与 Unreal 的遮罩布局不同，请按着色器要求选择预设。
- 需要更小体积时，可把导出的 PNG 再交给图片压缩工具。
