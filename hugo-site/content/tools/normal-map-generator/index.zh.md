---
title: "高度图转法线贴图"
date: 2026-12-11
lastmod: 2026-12-11
description: "把灰度高度图转换成切线空间法线贴图，可调强度并切换 OpenGL / DirectX 约定。"
tags: [法线贴图生成, 高度图转法线, 游戏贴图, DirectX 法线, OpenGL 法线, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "normal-map-generator"
faq:
  - q: "该选哪种约定？"
    a: "如果某个轴的光照看起来反了，就在 OpenGL 与 DirectX 之间切换。Unity 和 glTF 常用 OpenGL（+Y），Unreal 常用 DirectX（−Y）。"
  - q: "为什么法线贴图很噪？"
    a: "源高度图含高频细节或 JPEG 噪声。生成前轻微模糊，或降低强度。"
  - q: "能代替烘焙法线吗？"
    a: "不能。烘焙是把高模曲率转移到低模；本工具只是从高度图求斜率。"
related: [texture-channel-packer, seamless-texture-preview, hdri-pbr-preview, image-filter]
---
法线贴图能在不增加面数的情况下补充表面细节。只有高度图时，这个工具用 Sobel 算子转换，并可切换 DirectX / OpenGL 的绿色通道方向。

<!--more-->

{{< normal-map-generator >}}

## 功能

- 边缘环绕的 Sobel 检测
- 强度 1–10
- OpenGL（+Y）与 DirectX（−Y）约定
- 输出 512 / 1024 / 2048 或原始尺寸
- 切线空间 8 位 PNG

## 使用提示

- 高度图应为灰度且相对平滑；噪声会变成法线噪声，建议先模糊。
- DirectX 与 OpenGL 的绿色通道方向相反。Unity 常用 OpenGL 风格，Unreal 常用 DirectX，请按引擎选择。
- 这是细节法线，不是高模烘焙到低模的法线。烘焙请用 Blender、Substance 或 Marmoset。
- 边缘按环绕处理，高度图无缝时结果也能正确平铺。
