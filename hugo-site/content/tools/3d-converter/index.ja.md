---
title: "3Dコンバーター（GLB・glTF・USDZ・FBX・OBJ）"
date: 2026-12-11
lastmod: 2026-12-11
description: "GLB・glTF・FBX・OBJ・STL・PLYを、GLB・埋め込みglTF・USDZにブラウザ内で変換。アップロード不要。"
tags: [FBX to GLB, GLB to USDZ, glTF 変換, OBJ to GLB, 3D フォーマット変換, AR Quick Look]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "3d-converter"
faq:
  - q: "FBX→GLBでアニメーションは残りますか？"
    a: "標準的なトランスフォームアニメーションで正しく書き出されていれば、残ることが多いです。モーフや複雑なコンストレイントは失われる場合があるため、必ず確認してください。"
  - q: "USDZでテクスチャが消えるのはなぜですか？"
    a: "USDZ出力は標準的なPBRマテリアルに対応します。圧縮テクスチャ、カスタムシェーダー、一部のプロシージャルマテリアルは表現できません。"
  - q: "別々のテクスチャを持つ.gltfも変換できますか？"
    a: "現状はできません。DCCツールから.glbを書き出すか、先にリソースを.gltfへ埋め込んでください。"
related: [glb-viewer, glb-optimizer, model-thumbnail, vrm-inspector]
---
外注はFBXで納品し、マーケットプレイスはGLBを求め、iOS ARはUSDZを要求します。このコンバーターは一般的な交換形式を読み、エンジンとWebに必要な3形式をタブ内で書き出します。

<!--more-->

{{< 3d-converter >}}

## できること

- 入力：GLB・glTF・FBX・OBJ・STL・PLY
- 出力：GLB・埋め込みglTF・USDZ
- オービットと自動回転のプレビュー
- 三角形・マテリアル・テクスチャ・アニメーション数
- 書き出し前のスケール調整

## 使うときの注意

- FBXは広く対応しますが完全ではありません。マテリアル・埋め込みテクスチャ・アニメーションは残る場合がありますが、複雑なリグは失われることがあります。必ずエンジンで確認してください。
- USDZ出力は静的メッシュとマテリアル向けです。ブラウザのエクスポーターはスキンメッシュとアニメーションに対応しません。
- 外部.binやテクスチャを参照するglTFは、1回のアップロードでは解決できません。.glbか埋め込み.gltfを使ってください。
- 埋め込みglTFは画像をデータURIで保持するためGLBより大きくなります。JSONが必要な場合以外はGLBを使ってください。
