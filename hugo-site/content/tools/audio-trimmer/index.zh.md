---
title: "音频裁剪与循环点"
date: 2026-12-11
lastmod: 2026-12-11
description: "裁剪音效、设置干净的循环区间，导出 16 位 WAV，可用于 Unity、Unreal、Godot 或 Web。全程本地解码。"
tags: [音频裁剪, 循环点查找, WAV 编辑, 游戏音频, 音效裁剪, 循环音效]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "audio-trimmer"
faq:
  - q: "支持 MP3 吗？"
    a: "浏览器能解码就支持。输出是 WAV，不会再多一次有损压缩。"
  - q: "如何避免循环点咔哒？"
    a: "把起止点放在零交叉附近，并加 5–20 ms 的短淡入淡出。导出前多试听几次循环。"
  - q: "能导出 OGG 或 MP3 吗？"
    a: "不能。浏览器没有可靠的 MP3 编码器。请导出 WAV，再在引擎或音频软件里压缩。"
related: [audio-speed, audio-waveform, video-extract-audio, audio-recorder]
---
游戏音频很少刚好是需要的长度：3 分钟的导出里只有 0.2 秒的脚步，环境音则需要不咔哒的循环。载入文件，拖动起止点，试听循环，导出裁剪后的 WAV。

<!--more-->

{{< audio-trimmer >}}

## 功能

- 带选区的波形显示
- 起止滑块与选区时长
- 淡入淡出，避免爆音
- 选区循环试听
- 按原始采样率导出 16 位 PCM WAV

## 使用提示

- MP3、OGG、WAV、M4A、WebM 由浏览器解码，导出始终是未压缩 WAV。
- 好的循环在零交叉附近开始和结束，前后环境音一致。淡入淡出只能缓解，不能修复不匹配的循环。
- 超长文件请分段处理；解码会把整轨放进内存。
- Unity 和 Unreal 可直接导入 WAV，裁剪后在引擎内再压成 Vorbis 或 ADPCM。
