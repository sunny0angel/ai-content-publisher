---
title: "3D Math Converter (Euler / Quaternion)"
date: 2026-12-11
lastmod: 2026-12-11
description: "Convert between Euler angles, quaternions and axis-angle, and compute vector dot/cross products. XYZ order, degrees in and out."
tags: [quaternion converter, euler to quaternion, quaternion to euler, 3d math, vector cross product, game dev tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "3d-math-converter"
faq:
  - q: "Why do Unity and Unreal give different Euler values?"
    a: "They use different rotation orders. The same orientation can be expressed by different XYZ triples depending on the order. Convert quaternions, not Euler triples, when moving between engines."
  - q: "Is W first or last?"
    a: "This tool shows (x, y, z, w), matching three.js and glTF. Some math libraries use (w, x, y, z); reorder if needed."
  - q: "Can I use the quaternion directly in code?"
    a: "Yes. Copy x, y, z, w into your engine. It is normalized, so it is ready for slerp and matrix conversion."
related: [glb-viewer, avatar-budget-calculator, model-thumbnail]
---
Debugging a rotation usually means converting between the three representations engines expose. This page keeps Euler, quaternion and axis-angle in sync as you type, and adds a small vector calculator for dot, cross and normalization.

<!--more-->

{{< 3d-math-converter >}}

## What it does

- Euler XYZ (degrees) ↔ quaternion ↔ axis-angle
- Normalized quaternion output
- Vector dot, cross, length, normalized A and distance
- Live updates without a button

## Good to know

- Euler order matters. This tool uses XYZ, the default in three.js; Unity uses ZXY, Unreal uses ZYX (roll-pitch-yaw). Results can differ.
- Quaternions are normalized on output. A zero quaternion is treated as identity.
- Gimbal lock is inherent to Euler angles; use quaternions for interpolation.
- Angles are in degrees at the UI, radians internally.
