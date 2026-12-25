---
title: "OCR & PDF Text Extractor — Local, No Upload"
date: 2026-12-18
lastmod: 2026-12-25
description: "Extract PDF text with pdf.js and OCR scanned pages or images with Tesseract.js — files and text never leave your browser. No upload, no account. Best on clear printed text; handwriting and blurry images are not supported."
tags: [OCR, PDF text extraction, Tesseract.js, pdf.js, scanned PDF, local OCR, privacy]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "ocr"
faq:
  - q: "When does the tool use OCR instead of the PDF text layer?"
    a: "In Auto mode it reads each page's text layer first. A page with at least 25 non-space characters and no large share of broken characters is extracted directly with pdf.js and its coordinates. Pages with no usable text — scans, photos, image-only exports — are rendered at 300 DPI and passed to OCR. You can also force text-layer-only or OCR for all pages."
  - q: "Are my PDFs or images uploaded?"
    a: "No. PDF parsing uses pdf.js in this tab, OCR uses Tesseract.js in a local Web Worker, and the language models are served from this site. No file is sent to a server."
  - q: "Which OCR languages are supported?"
    a: "English, Simplified Chinese, Traditional Chinese and Japanese — plus a dedicated vertical Japanese model (jpn_vert). You can select several horizontal languages at once for mixed documents; for vertical Japanese choose 日本語（縦書き）, which switches the layout to a single uniform block automatically. The best LSTM models are used, about 11–12 MB per language, downloaded once and cached by the browser."
  - q: "Why is OCR text sometimes wrong?"
    a: "Handwriting, decorative fonts, skewed or low-resolution scans and complex multi-column layouts are hard for OCR. Try Auto enhancement or binarization, change the layout mode, and scan at 300 DPI. If the PDF has a text layer, use Text layer only — it is exact."
  - q: "What is in the coordinates JSON?"
    a: "For text-layer pages it contains every text item with x, y, width, height and font size, plus page dimensions. It is useful for rebuilding layouts, highlighting search hits or debugging PDF text order. OCR pages export their text and confidence instead."
  - q: "Can I rely on OCR or extracted text for contracts or official documents?"
    a: "No tool can guarantee 100% accuracy. Treat the output as a draft and check names, amounts, dates and clauses against the original. For legal, medical or financial decisions, have a qualified person review the document. The tool is provided as-is without warranty, and you are responsible for how the output is used."
  - q: "What inputs are supported, and what is not supported?"
    a: "Supported: clear, high-resolution printed text and clean digital text — 300 DPI flatbed scans, PDF exports, high-resolution screenshots, and sharp photos of flat paper with even lighting. Not supported: handwriting and signatures, blurry or low-resolution images, severe perspective or folded pages, heavy shadow or uneven lighting that hides strokes, decorative or ultra-thin fonts, busy backgrounds and complex layouts. Accuracy on unsupported inputs cannot be guaranteed at all."
related: [table-to-excel, pdf-to-jpg, pdf-info, pdf-compress]
---

Most OCR tools run OCR on everything — including PDFs that already contain selectable text. OCR guesses; a text layer is exact. This tool reads the PDF text layer with pdf.js, rebuilds lines and spacing from character coordinates, and only falls back to OCR when a page has no usable text.

<!--more-->

{{< ocr >}}

Need structured cells instead of plain text? Use the [Image & PDF Table to Excel](/tools/table-to-excel/) tool: it detects the table grid or column alignment, lets you edit the preview and exports `.xlsx`.

## What it does

- Reads PDF text items and coordinates with pdf.js, then reconstructs lines, spaces and paragraph gaps
- Falls back to Tesseract.js OCR only for pages without a usable text layer
- Images (PNG, JPG, WebP) go straight to OCR
- Five OCR models using the best LSTM data: English, Simplified Chinese, Traditional Chinese, Japanese and dedicated vertical Japanese (jpn_vert)
- Auto enhancement (upscale, grayscale, contrast) or Otsu binarization for scans
- Layout presets: automatic, single block, single line, sparse text
- Automatic deskew plus adaptive local-background threshold, unsharp sharpening and accuracy modes: Balanced always runs a second complementary pass and retries low-confidence pages; Maximum adds a third layout pass and, where resolution allows, a higher-resolution pass
- Export as TXT or as a JSON file with per-item coordinates

## Good to know

- **Text-layer PDFs do not download the OCR engine.** If every selected page has text, Tesseract.js and the language data are never fetched.
- OCR language data is 11–12 MB per language, downloaded once and cached in the browser. The first OCR run takes a few seconds longer.
- OCR is not perfect: handwriting, decorative fonts, skew, low-resolution scans and multi-column layouts are hard. For a scan, 300 DPI and a straight page matter more than any setting.
- Password-protected PDFs must be unlocked in a reader first.
- The coordinates JSON covers text-layer pages. OCR pages export plain text and confidence.

## Why local OCR? (no upload)

Most online OCR services upload the image or PDF to a server, queue it, and send back text. This tool is different:

- **Files never leave the browser.** The PDF or image is read with the File API; pdf.js and Tesseract.js run in this tab and a local Web Worker. There is no upload endpoint for documents.
- **Recognized text stays local.** Text, confidence scores and coordinate JSON exist only in this page until you copy or download them.
- **No account, queue or per-page pricing.** Only the OCR engine and the selected language model are fetched from this site once, then cached by the browser.
- **Works after the first load.** Once cached, no OCR service connection is needed.

Local processing protects privacy, not accuracy. Always verify important numbers, dates and legal text.

## Supported and unsupported input

**Supported:** clear, high-resolution printed text and clean digital text — 300 DPI flatbed scans, PDF exports, high-resolution screenshots, and sharp photos of flat paper with even lighting. Vertical Japanese printed text is supported with the dedicated 日本語（縦書き） model.

**Not supported:** handwriting and signatures, blurry or low-resolution images, severe perspective or folded pages, heavy shadow or uneven lighting that hides strokes, decorative or ultra-thin fonts, busy backgrounds and complex layouts. Accuracy on these inputs **cannot be guaranteed at all**.

Even supported input can contain errors. Use the quality badge and confidence score as hints, not proof.

## Accuracy & responsibility

OCR is probabilistic recognition, not a guarantee. Even a PDF text layer can produce wrong glyphs, ligatures or reading order with unusual fonts and encodings, and scans can be misread because of blur, skew, compression or complex layouts. The confidence score is Tesseract's internal estimate — not a legal, factual or financial validation.

- Never rely on raw output for contracts, medical records, financial statements, invoices or official filings without human review against the original.
- The tool is provided **"as is"**, without warranty of any kind, express or implied. You are responsible for verifying the text and for how it is used.
- Privacy is local, not infallible: files stay in your browser, but accuracy still depends on source quality.

## Tips for better accuracy

- If a PDF has selectable text, choose Text layer only — it avoids OCR mistakes entirely.
- For scans, keep the page straight and scan at 300 DPI. The tool renders PDF pages at 300 DPI by default.
- Try Auto enhancement first; use Binarize for clean black-on-white documents, not for photos.
- For a screenshot of a single line, choose Single line; for menus or tables with gaps, Sparse text.
- Select the exact language. Japanese text with only English selected will produce garbage, and the reverse is also true.
- If a page shows **Low confidence**, try Maximum mode or a different layout preset, then compare against the original.
- For uneven lighting or shadows, try **Adaptive threshold**; for slightly soft text, **Sharpen** can help. If quality is marked **Low**, the input is outside the supported range — rescan instead of trusting the output.
- For vertical Japanese, select **日本語（縦書き）**; the layout switches to a single uniform block. Handwriting is still not supported.
