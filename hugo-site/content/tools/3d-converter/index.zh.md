---
title: "3D 格式转换器（GLB、glTF、USDZ、FBX、OBJ）"
date: 2026-12-11
lastmod: 2026-12-11
description: "在浏览器内把 GLB、glTF、FBX、OBJ、STL、PLY 转成 GLB、内嵌 glTF 或 USDZ。不上传、不注册。"
tags: [FBX 转 GLB, GLB 转 USDZ, glTF 转换, OBJ 转 GLB, 3D 格式转换, AR Quick Look]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "3d-converter"
faq:
  - q: "FBX 转 GLB 会保留动画吗？"
    a: "如果 FBX 使用标准变换动画且导出正确，通常会保留；morph 和复杂约束可能丢失，请在目标引擎中验证。"
  - q: "为什么 USDZ 丢贴图？"
    a: "USDZ 导出支持标准 PBR 材质；压缩贴图、自定义着色器和部分程序化材质无法表达。"
  - q: "能转换带外部贴图的 .gltf 吗？"
    a: "暂不支持。请从 DCC 工具导出 .glb，或先把资源内嵌进 .gltf。"
related: [glb-viewer, glb-optimizer, model-thumbnail, vrm-inspector]
---
外包交付 FBX，资产商店要 GLB，iOS AR 要 USDZ。这个转换器读取常见交换格式，在标签页内写出引擎和 Web 需要的三种格式。

<!--more-->

{{< 3d-converter >}}

## 功能

- 输入：GLB、glTF、FBX、OBJ、STL、PLY
- 输出：GLB、内嵌 glTF、USDZ
- 场景预览，支持环绕与自动旋转
- 三角面、材质、贴图与动画统计
- 导出前缩放

## 使用提示

- FBX 支持面广但不完美：材质、内嵌贴图和动画可能保留，复杂绑定可能丢失，务必在引擎里验证。
- USDZ 导出面向静态网格和材质，浏览器导出器不支持骨骼动画。
- 引用外部 .bin 或贴图的 glTF 无法通过单文件上传解析，请使用 .glb 或内嵌 .gltf。
- 内嵌 glTF 把图片存成 data URI，体积比 GLB 大；除非工具明确需要 JSON，否则用 GLB。
