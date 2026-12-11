---
title: "VRM 角色体检"
date: 2026-12-11
lastmod: 2026-12-11
description: "在本地检查 VRM 角色：版本、作者、人形骨骼、表情、SpringBone、三角面、材质与贴图显存。"
tags: [VRM 体检, VRM 检查器, VRM 面数, VRM 角色, VRM 1.0, 虚拟主播工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "vrm-inspector"
faq:
  - q: "角色会上传吗？"
    a: "不会。VRM 在本标签页内解析和渲染，不会发送到服务器。"
  - q: "为什么没有 SpringBone？"
    a: "部分 VRM 0.x 的保存方式不同，或文件本身不规范，运行时读不到。报告只反映实际读取到的内容。"
  - q: "能判断 VRChat 性能等级吗？"
    a: "不能。等级取决于 SDK 组件和最新阈值。本页报告原始数字，参考预算请用性能计算器。"
related: [glb-viewer, avatar-budget-calculator, glb-optimizer, model-thumbnail]
---
VRM 文件不只是网格：还有元数据、人形骨骼映射、表情和 SpringBone。这个体检工具读取这些结构，以及决定角色能否在 Quest 或 VRChat 流畅运行的性能数字。

<!--more-->

{{< vrm-inspector >}}

## 功能

- 支持 VRM 0.x 与 VRM 1.0
- 标题、作者与许可信息
- 人形骨骼数量
- 表情列表与 SpringBone 数量
- 三角面、材质、贴图显存与 morph
- 3D 预览、截图与 JSON 报告

## 使用提示

- 读取的是 VRM 元数据和场景结构，不是 .unitypackage 里的 VRChat SDK 组件。
- 三角面和贴图预算是参考值；官方上限请查阅 VRChat 与 Meta 的最新文档。
- VRM 0.x 会为显示而旋转，报告反映加载后的场景。
- JSON 报告可用于资产验收，或对比同一角色的两个版本。
