---
title: "HDRI 与 PBR 材质预览"
date: 2026-12-11
lastmod: 2026-12-11
description: "在球体上预览 PBR 材质，可加载 HDRI 环境。放入基础色、法线、粗糙度、金属度和 AO 贴图，全程本地。"
tags: [PBR 材质预览, HDRI 查看器, 贴图预览, 粗糙度 金属度, 环境贴图, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "hdri-pbr-preview"
faq:
  - q: "支持哪些 HDRI 格式？"
    a: "Radiance .hdr。本预览不解码 EXR，请先转成 .hdr。"
  - q: "为什么材质太暗？"
    a: "环境可能偏暗或曝光太低。提高曝光，并检查基础色是否接近黑色。"
  - q: "能预览整个模型而不是球体吗？"
    a: "模型请用 GLB 查看器。这个页面刻意用球体做材质测试，排除形状和 UV 干扰。"
related: [glb-viewer, model-thumbnail, texture-channel-packer, normal-map-generator]
---
粗糙度贴图在图片软件里看着对，贴到模型上却不对。这个预览把贴图放到真实环境下的球体上，在导入引擎前判断高光、金属反应和法线方向。

<!--more-->

{{< hdri-pbr-preview >}}

## 功能

- 基础色、法线、粗糙度、金属度、AO 贴图
- HDRI 环境上传（.hdr）
- 粗糙度与金属度倍率
- 曝光控制
- 自动旋转与 PNG 导出

## 使用提示

- 贴图按 glTF 规则解释：基础色和自发光为 sRGB，数据贴图为线性。
- 如果表面看起来上下颠倒，请检查法线贴图的 OpenGL/DirectX 约定和绿色通道。
- glTF 的 AO 使用第二套 UV；本预览为简化使用第一套 UV。
- 4K HDRI 体积较大，快速检查用 1K 或 2K 即可。
