---
title: "VRM Avatar Inspector"
date: 2026-12-11
lastmod: 2026-12-11
description: "Inspect a VRM avatar locally: version, author, humanoid bones, expressions, spring bones, triangles, materials and texture memory."
tags: [vrm inspector, vrm checker, vrm polygon count, vrm avatar, vrm 1.0, vtuber tools]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "vrm-inspector"
faq:
  - q: "Does it upload my avatar?"
    a: "No. The VRM is parsed and rendered in this tab. Nothing is sent to a server."
  - q: "Why are spring bones missing?"
    a: "Some VRM 0.x files store spring bones differently, and malformed files may not expose them. The report shows what the runtime could read."
  - q: "Can it check VRChat performance rank?"
    a: "No. VRChat ranks depend on SDK components and current thresholds. This page reports the raw numbers; use the budget calculator for guidance."
related: [glb-viewer, avatar-budget-calculator, glb-optimizer, model-thumbnail]
---
A VRM file carries more than a mesh: metadata, a humanoid bone map, expressions and spring bones. This inspector reads those structures and the performance numbers that decide whether the avatar runs smoothly on a Quest or in VRChat.

<!--more-->

{{< vrm-inspector >}}

## What it does

- VRM 0.x and VRM 1.0 support
- Title, author and license metadata
- Humanoid bone count
- Expression list and spring bone count
- Triangles, materials, texture memory and morph targets
- 3D preview with orbit, screenshot and JSON report

## Good to know

- This reads VRM metadata and scene structure, not VRChat SDK components inside a .unitypackage.
- Triangle and texture budgets are guidance. Check current VRChat and Meta documentation for official limits.
- VRM 0.x avatars are rotated for display; the report reflects the loaded scene.
- Use the JSON report for asset reviews or to compare two versions of an avatar.
