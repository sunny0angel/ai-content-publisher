---
title: "3D 数学转换器（欧拉角 / 四元数）"
date: 2026-12-11
lastmod: 2026-12-11
description: "在欧拉角、四元数和轴角之间互转，并计算向量点积与叉积。XYZ 顺序，角度制。"
tags: [四元数转换, 欧拉角转四元数, 四元数转欧拉角, 3D 数学, 向量叉积, 游戏开发工具]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "3d-math-converter"
faq:
  - q: "为什么 Unity 和 Unreal 的欧拉值不同？"
    a: "因为旋转顺序不同。同一朝向在不同顺序下会得到不同的 XYZ 三元组。跨引擎迁移时请转换四元数，而不是欧拉角。"
  - q: "W 在前还是在后？"
    a: "本工具显示 (x, y, z, w)，与 three.js 和 glTF 一致。部分数学库用 (w, x, y, z)，需要时请重排。"
  - q: "四元数能直接写进代码吗？"
    a: "可以。把 x、y、z、w 复制到引擎即可；已归一化，可直接用于 slerp 和矩阵转换。"
related: [glb-viewer, avatar-budget-calculator, model-thumbnail]
---
调试旋转时，经常需要在引擎提供的三种表示之间转换。这个页面会在输入时同步欧拉角、四元数和轴角，并附带点积、叉积、归一化的小计算器。

<!--more-->

{{< 3d-math-converter >}}

## 功能

- 欧拉角 XYZ（度）↔ 四元数 ↔ 轴角
- 输出归一化四元数
- 向量点积、叉积、长度、A 归一化与距离
- 无需按钮，实时更新

## 使用提示

- 欧拉角顺序很关键。本工具用 three.js 默认的 XYZ；Unity 用 ZXY，Unreal 用 ZYX（roll-pitch-yaw），结果可能不同。
- 四元数输出会归一化，零四元数按单位四元数处理。
- 万向节死锁是欧拉角固有问题，插值请用四元数。
- 界面输入为角度制，内部按弧度计算。
