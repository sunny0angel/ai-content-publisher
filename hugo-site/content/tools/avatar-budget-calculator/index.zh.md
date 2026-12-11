---
title: "角色与模型性能预算计算器"
date: 2026-12-11
lastmod: 2026-12-11
description: "把三角面、材质、贴图显存、骨骼和 draw call 与 Quest、移动端、PC VR、浏览器的参考预算对比。"
tags: [角色性能, VRM 优化, VRChat 角色预算, Quest 角色, 面数预算, 游戏性能]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "avatar-budget-calculator"
faq:
  - q: "这些是 VRChat 官方上限吗？"
    a: "不是。它们是保证流畅的实践目标。发布前请查阅 VRChat、Meta Quest 和引擎的最新文档。"
  - q: "为什么贴图显存这么关键？"
    a: "一张 4K RGBA 贴图带 mipmap 约占 85 MB 显存。几张就能压垮一体机，即使网格很轻。"
  - q: "应该先削什么？"
    a: "通常先降贴图尺寸和材质数，再减面。draw call 是材质与子网格的总和，做图集能同时改善两项。"
related: [glb-viewer, vrm-inspector, glb-optimizer, glb-batch-report]
---
在 Blender 里看着很轻的模型，到了 Quest 上仍可能掉帧。罪魁祸首通常是贴图显存、材质数和 draw call，而不只是面数。填入数字，看看哪一项超预算。

<!--more-->

{{< avatar-budget-calculator >}}

## 功能

- Quest 2、Quest 3、移动端、PC VR、Web 预设
- 可编辑三角面、材质、贴图 MB、骨骼、蒙皮网格、draw call
- 逐项显示合格 / 接近 / 超标
- 给出直白结论与下一步

## 使用提示

- 这些是实践参考预算，不是平台官方上限。VRChat、Meta、Unity 各有自己的规则并且会调整。
- 贴图显存按宽×高×4 字节×1.33（mipmap）估算；压缩格式会更小。
- draw call 用材质数近似；做图集和合并能同时降低两者。
- 用 GLB 查看器检查实际模型，可直接得到这些数字。
