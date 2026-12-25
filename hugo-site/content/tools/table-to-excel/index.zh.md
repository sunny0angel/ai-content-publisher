---
title: "图片/PDF 表格转 Excel（本地 OCR）"
date: 2026-12-25
lastmod: 2026-12-25
description: "把表格截图和 PDF 表格转换成可编辑的 Excel（.xlsx），全部在浏览器内完成。本地 OCR 与网格检测，不上传、不注册。"
tags: [图片转Excel, 表格转Excel, PDF表格转Excel, OCR表格, 截图转Excel, 本地OCR, 不上传]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "table-to-excel"
faq:
  - q: "表格截图不上传也能转 Excel 吗？"
    a: "可以。图片用 File API 读取，OCR 在本地 Web Worker 中用 Tesseract.js 运行，.xlsx 由本标签页内的 SheetJS 生成。图片和识别出的表格数据不会发送到服务器。"
  - q: "支持有文字层的 PDF 表格吗？"
    a: "支持，而且最准确。pdf.js 直接读取文本项和坐标，按位置还原行列，不会下载 OCR 引擎。扫描 PDF 才会回退到本地 OCR。"
  - q: "哪些表格不支持？"
    a: "合并单元格、多行表头、手写内容、模糊或低分辨率图片、严重透视以及复杂嵌套排版无法稳定支持。导出前请在预览中核对金额、姓名和日期。"
  - q: "下载 Excel 前可以修改 OCR 错误吗？"
    a: "可以。预览表格可直接编辑：点击单元格修正后再下载 Excel。PDF 的所有工作表会导出到同一个工作簿，CSV 和 TSV 导出当前工作表。"
related: [ocr, pdf-to-jpg, pdf-info, pdf-merge]
---

把表格截图或 PDF 表格在本地转换成可编辑的 Excel 工作簿。有文字层的 PDF 直接按字符坐标重建；图片和扫描页使用 OCR 加行列检测。

<!--more-->

{{< table-to-excel >}}

## 功能

- 图片输入：PNG、JPG、WebP、截图、印刷表格照片
- PDF 输入：文字层表格用 pdf.js，扫描表格回退 OCR
- 表格检测：优先检测网格线，否则按文字对齐聚类
- 导出前可编辑预览
- 导出 Excel `.xlsx`（全部工作表）、CSV、TSV
- PDF 多页合并为一个工作簿

## 使用提示

- Excel 写入库 SheetJS 只在点击下载时加载。
- 网格线清晰的表格行列最可靠；合并单元格会按文字中心归入某一列。
- 预览上方会显示 OCR 置信度与警告；置信度低时请逐个核对数值。
