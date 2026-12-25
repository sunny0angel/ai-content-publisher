---
title: "Image & PDF Table to Excel (Local OCR)"
date: 2026-12-25
lastmod: 2026-12-25
description: "Turn table screenshots and PDF tables into an editable Excel (.xlsx) file in your browser. Local OCR and grid detection — no upload, no account."
tags: [image to excel, table to excel, PDF table to Excel, OCR table, screenshot to Excel, local OCR, no upload]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "table-to-excel"
faq:
  - q: "Can I convert a table screenshot to Excel without uploading it?"
    a: "Yes. The image is read with the File API, OCR runs in a local Web Worker with Tesseract.js, and the .xlsx file is generated in this tab with SheetJS. Your image and recognized table data are never sent to a server."
  - q: "Does it work on text-layer PDF tables?"
    a: "Yes, and those are the most accurate: pdf.js reads the text items and coordinates directly, rows and columns are reconstructed from those positions, and no OCR engine is downloaded. Scanned PDFs fall back to local OCR."
  - q: "Which tables are not supported?"
    a: "Merged cells, multi-line headers, handwritten entries, blurry or low-resolution images, strong perspective and complex nested layouts are not reliably supported. Always check amounts, names and dates in the preview before exporting."
  - q: "Can I fix OCR errors before downloading Excel?"
    a: "Yes. The preview table is editable: click any cell to correct it, then click Download Excel. All sheets are exported to one workbook; CSV and TSV export the active sheet."
related: [ocr, pdf-to-jpg, pdf-info, pdf-merge]
---

Turn a table screenshot or a PDF table into an editable Excel workbook — locally. Text-layer PDFs are reconstructed directly from character coordinates; images and scanned pages use OCR plus row/column detection.

<!--more-->

{{< table-to-excel >}}

## What it does

- Image input: PNG, JPG, WebP, screenshots, photos of printed tables
- PDF input: text-layer tables via pdf.js, scanned tables via OCR fallback
- Table detection: visible grid lines first, then text-alignment clustering
- Editable preview before export
- Excel `.xlsx` (all sheets), CSV and TSV export
- Editable multi-page workbook for PDFs

## Good to know

- The `.xlsx` writer (SheetJS) is loaded only when you click the Excel download button.
- Excel pages with clear grid lines give the most reliable rows and columns. Merged cells are flattened into the column where their text centre falls.
- OCR confidence and warnings are shown above the preview; low confidence means verify every number.
