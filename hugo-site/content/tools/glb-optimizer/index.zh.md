---
title: "GLB 瘦身（Meshopt 与贴图）"
date: 2026-12-11
lastmod: 2026-12-11
description: "在本地给 GLB 瘦身：去重、清理、焊接、缩小贴图并应用 Meshopt 压缩。Draco / KTX2 输入会先解码。"
tags: [GLB 优化, GLB 压缩, Meshopt, glTF 优化, 贴图缩小, 资产瘦身]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-optimizer"
faq:
  - q: "会保留动画吗？"
    a: "会。动画保留，并可选择重采样以减少关键帧。"
  - q: "为什么文件变大了？"
    a: "可能贴图本来就压缩过，或没启用 Meshopt。工具会与原文件比较，变大时拒绝下载。"
  - q: "能输出 Draco 吗？"
    a: "Draco 输入会解码，但输出用 Meshopt。Draco 编码需要较重的原生编码器，浏览器里不够可靠。"
related: [glb-viewer, glb-batch-report, texture-channel-packer, 3d-converter]
---
30 MB 的 GLB 在工作站上没问题，在一体机上很痛苦。这个工具会去重、清理未使用节点、焊接顶点、缩小贴图并应用 Meshopt 压缩，然后显示真实的优化前后体积。

<!--more-->

{{< glb-optimizer >}}

## 功能

- 去重、清理、焊接与可选扁平化
- 贴图缩小到 4096 / 2048 / 1024 / 512
- 带量化的 Meshopt 几何压缩
- 动画重采样
- 前后体积与贴图数量

## 使用提示

- Meshopt 输出需要引擎支持 EXT_meshopt_compression。Three.js、Babylon.js 支持，部分 Unity/Unreal 导入器不支持，请在目标引擎验证。
- 扁平化会合并静态网格并破坏骨骼层级，适合道具和场景，不要用于角色。
- 缩小贴图往往是收益最大的一步，但输出不可逆，请保留原文件。
- 如果优化后反而更大，工具不会下载。请降低贴图尺寸或启用 Meshopt。
