---
title: "GLB Batch Inspector & CSV Report"
date: 2026-12-11
lastmod: 2026-12-11
description: "Drop a folder of GLBs and get one table of triangles, materials, textures, memory, bones and animations. Export CSV for reviews."
tags: [glb batch inspector, 3d asset audit, glb csv report, asset pipeline, game asset management]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "glb-batch-report"
faq:
  - q: "How many files can it handle?"
    a: "Dozens comfortably. Hundreds depend on file size and device memory; split the batch if the tab slows down."
  - q: "Does it render previews?"
    a: "No. It only parses statistics to keep the batch fast. Use the thumbnail renderer for images."
  - q: "Can I export only the failures?"
    a: "Not directly. Sort the CSV by the tri or extension column; failed files have empty metrics and an error note in the table."
related: [glb-viewer, glb-optimizer, avatar-budget-calculator, 3d-converter]
---
Reviewing an outsourced batch one model at a time does not scale. Drop the folder, get a sortable table of the numbers that matter, and export a CSV for the asset tracker or the next review meeting.

<!--more-->

{{< glb-batch-report >}}

## What it does

- Multiple GLB/glTF files in one run
- Columns: size, triangles, materials, textures, texture MB, bones, animations, extensions
- CSV export
- Per-file error rows so one bad file does not stop the batch

## Good to know

- Files are parsed one at a time in the tab. Hundreds of assets will take a while and use memory.
- Texture memory is an estimate before GPU compression.
- CSV uses bytes for size and rounded texture MB, so it is easy to sort in a spreadsheet.
- For a visual check, open individual files in the GLB viewer.
