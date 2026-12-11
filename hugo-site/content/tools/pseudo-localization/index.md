---
title: "Pseudo-Localization Generator"
date: 2026-12-11
lastmod: 2026-12-11
description: "Expand and accent UI strings to expose hardcoded text, truncation and layout breaks before real translation. Plain text or JSON."
tags: [pseudo localization, pseudo-localization generator, i18n testing, game localization, ui truncation test, json localization]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "pseudo-localization"
faq:
  - q: "Why wrap strings in brackets?"
    a: "Brackets make string concatenation visible. If you see \"[ Save ] changes\" in the UI, the sentence was assembled from pieces and will break in languages with different word order."
  - q: "Does it translate anything?"
    a: "No. It produces fake, accented text of similar shape. Real translations still come from translators or a TMS."
  - q: "Can I use it on a JSON localization file?"
    a: "Yes. Choose JSON mode and every string value is transformed recursively while keys and numbers stay untouched."
related: [json-formatter, json-to-csv, markdown-previewer, text-diff]
---
Pseudo-localization replaces Latin letters with accented equivalents, expands each string by 30–40%, and wraps it in brackets. If a button breaks, a label truncates or a string stays in plain English, you find it before paying for translation.

<!--more-->

{{< pseudo-localization >}}

## What it does

- Accent map for A–Z and a–z
- Expansion from 0% to 60%
- Optional [ ] wrapping to expose concatenation
- Plain text or recursive JSON mode
- Character growth readout

## Good to know

- Keep JSON keys unchanged; only string values are transformed.
- A 30–40% expansion approximates German and Finnish. For Japanese or Chinese, check line wrapping rather than raw length.
- Pseudo-localization does not replace real translation QA; it catches layout and engineering bugs earlier.
- Use the copied output in a staging build, not in production.
