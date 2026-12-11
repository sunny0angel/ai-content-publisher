---
title: "GLB 批量体检与 CSV 报告"
date: 2026-12-11
lastmod: 2026-12-11
description: "一次放入多个 GLB，生成三角面、材质、贴图、显存、骨骼和动画的表格，可导出 CSV 用于验收。"
tags: [GLB 批量检查, 3D 资产审计, GLB CSV 报告, 资产管线, 游戏资产管理]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-batch-report"
faq:
  - q: "一次能处理多少文件？"
    a: "几十个很轻松。数百个取决于文件大小和设备内存，变慢时请分批。"
  - q: "会生成预览图吗？"
    a: "不会。只解析统计数据以保证批量速度；图片请用缩略图渲染器。"
  - q: "能只导出失败项吗？"
    a: "不能直接导出。按 CSV 的三角面或扩展列排序，指标为空的行就是失败项。"
related: [glb-viewer, glb-optimizer, avatar-budget-calculator, 3d-converter]
---
逐个检查外包资产无法规模化。整包放入，得到关键数字的表格，并导出 CSV 用于资产台账或评审会。

<!--more-->

{{< glb-batch-report >}}

## 功能

- 一次处理多个 GLB / glTF
- 列：大小、三角面、材质、贴图、贴图 MB、骨骼、动画、扩展
- CSV 导出
- 单个坏文件不会中断整批，错误会单独成行

## 使用提示

- 文件在标签页内逐个解析；数百个资产会耗时并占用内存。
- 贴图显存是 GPU 压缩前的估算值。
- CSV 的大小用字节、贴图 MB 取整，方便在表格里排序。
- 需要看外观时，请逐个用 GLB 查看器打开。
