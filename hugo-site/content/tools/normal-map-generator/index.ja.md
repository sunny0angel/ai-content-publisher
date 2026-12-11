---
title: "ハイトマップから法線マップ生成"
date: 2026-12-11
lastmod: 2026-12-11
description: "グレースケールのハイトマップから、強さとOpenGL/DirectX規約を選べるタンジェント空間の法線マップを生成します。"
tags: [法線マップ 生成, ハイトマップ, ノーマルマップ 変換, ゲームテクスチャ, DirectX 法線, OpenGL 法線]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "normal-map-generator"
faq:
  - q: "どちらの規約を選べばよいですか？"
    a: "片方の軸で光が逆に感じたらOpenGLとDirectXを切り替えてください。UnityやglTFはOpenGL（+Y）、UnrealはDirectX（−Y）が一般的です。"
  - q: "法線マップがザラザラするのはなぜですか？"
    a: "元のハイトマップに高周波のディテールやJPEGノイズがあるためです。生成前に少しぼかすか、強さを下げてください。"
  - q: "ベイクした法線の代わりになりますか？"
    a: "いいえ。ベイクはハイポリの曲率を転写しますが、このツールはハイト画像から傾きを求めるだけです。"
related: [texture-channel-packer, seamless-texture-preview, hdri-pbr-preview, image-filter]
---
法線マップはポリゴンを増やさずに表面ディテールを追加します。ハイトマップしかない場合でも、Sobelフィルタで変換し、DirectX/OpenGL向けに緑チャンネルを反転できます。

<!--more-->

{{< normal-map-generator >}}

## できること

- 端をラップするSobelエッジ検出
- 強さ1〜10
- OpenGL（+Y）／DirectX（−Y）規約
- 出力512 / 1024 / 2048 / 元サイズ
- タンジェント空間の8ビットPNG

## 使うときの注意

- ハイトマップはグレースケールで、ある程度滑らかにしてください。ノイズは法線のノイズになります。
- DirectXとOpenGLは緑チャンネルの向きが違います。UnityはOpenGL系、UnrealはDirectX系が一般的です。
- これはディテール用の法線マップで、ハイポリからローポリへのベイクではありません。ベイクはBlenderやSubstance、Marmosetを使ってください。
- 端はラップするため、ハイトマップがシームレスならタイルしても破綻しません。
