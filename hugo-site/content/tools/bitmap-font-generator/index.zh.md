---
title: "位图字体生成器（BMFont）"
date: 2026-12-11
lastmod: 2026-12-11
description: "用任意系统字体生成位图字体图集和 BMFont 的 .fnt 文件。透明 PNG 上的白色字形，可直接用于游戏引擎。"
tags: [位图字体生成, BMFont, 字体图集, 游戏字体, 精灵字体, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "bitmap-font-generator"
faq:
  - q: "这是 SDF 字体吗？"
    a: "不是，是经典位图字体图集。SDF 字体任意缩放都清晰，但需要不同的生成器和着色器。"
  - q: "为什么有些字形被裁掉？"
    a: "增大间距，或换用上下伸部更高的字体。工具按实际包围盒测量，但极端字形仍可能超出行高。"
  - q: "能用下载的 TTF 吗？"
    a: "只有安装到操作系统后才能用。浏览器无法直接解析任意 TTF，请先安装或改用系统字体。"
related: [pseudo-localization, sprite-sheet-packer, image-to-base64, glb-viewer]
---
引擎需要的是贴图加度量文件，而不是 TTF。这个工具用系统字体渲染字符集，打包成 2 的幂图集，并生成描述每个字符的 BMFont .fnt。

<!--more-->

{{< bitmap-font-generator >}}

## 功能

- 任意已安装系统字体，支持粗体与斜体
- 自定义字符集
- 可调字号、间距和图集宽度
- 按实测 advance 生成可变宽度字形
- PNG 图集 + BMFont 文本 .fnt

## 使用提示

- Windows、macOS、Linux 的系统字体不同。需要可复现构建时，请选构建机上已安装的字体。
- 图集是透明背景上的白色字形，颜色在引擎或着色器里设置。
- BMFont 文本格式被 Unity、Godot、Phaser、LibGDX、Cocos 和许多自研加载器支持。
- 日文和中文的字符量很大，只生成游戏实际用到的字，或运行时使用动态字体。
