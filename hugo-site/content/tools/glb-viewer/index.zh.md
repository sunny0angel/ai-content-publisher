---
title: "GLB / glTF 查看器与资产体检"
date: 2026-12-11
lastmod: 2026-12-11
description: "打开 GLB / glTF，检查三角面、材质、贴图显存、骨骼、morph、动画以及 Draco / KTX2 扩展。不上传。"
tags: [GLB 查看器, glTF 查看器, 3D 模型体检, GLB 面数, Draco, KTX2, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-viewer"
faq:
  - q: "模型会上传吗？"
    a: "不会。文件在本标签页内读取和渲染，只有首次访问会从本站下载引擎。"
  - q: "为什么模型是黑的？"
    a: "可能没有材质、材质没有烘焙光照，或贴图解码失败。检查材质与贴图列表，并试试线框模式。"
  - q: "能打开 FBX 或 OBJ 吗？"
    a: "这个页面只支持 GLB / glTF。FBX、OBJ、STL、PLY 请先用 3D 转换器转成 GLB。"
related: [glb-batch-report, glb-optimizer, model-thumbnail, vrm-inspector]
---
模型进入 Unity、Unreal 或 WebXR 之前，必须先知道里面有什么。这个查看器会渲染文件，并报告决定性能的数字：三角面、顶点、draw call、材质、贴图尺寸与显存、骨骼、morph 和动画片段。

<!--more-->

{{< glb-viewer >}}

## 功能

- 本地渲染，支持环绕、线框和自动旋转
- 三角面、顶点、网格与 draw call 统计
- 材质与贴图清单，估算贴图显存
- 骨骼、蒙皮网格与 morph
- 动画片段时长与播放
- Draco、KTX2 等扩展检测
- 高面数、超大贴图、缺少 UV 的警告

## 使用提示

- 首次加载会下载约 1 MB 的 3D 引擎，之后同一标签页会复用。
- Draco 和 KTX2 在本地解码；加密或损坏的文件无法打开。
- 贴图显存是估算值：宽×高×4 字节×1.33（mipmap），未计 GPU 压缩。
- 这是诊断工具，不是渲染器；光照为中性棚拍光，不代表游戏场景。
