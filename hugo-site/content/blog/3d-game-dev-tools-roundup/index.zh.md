---
title: "17 款在浏览器内完成 3D 与游戏资产工作的工具"
date: 2026-12-11
lastmod: 2026-12-11
description: "在浏览器内检查、转换、优化和预览 GLB、glTF、VRM、贴图、精灵和游戏音频。17 款本地 3D 与游戏资产工具——不上传、不注册。"
tags: [3D 工具, 游戏开发, GLB, glTF, VRM, 贴图工具, 浏览器工具, 隐私]
categories: ["AI Tools"]
images:
  featured_image: "/images/blog-3d-tools-roundup.jpg"
draft: false
authors: ["AI Forward"]
slug: "3d-game-dev-tools-roundup"
---

> **题图：** 在浏览器内本地渲染测试模型的 GLB 查看器。AI Forward 截图。

3D 有一个 PDF 没有的隐私问题。未公开的角色、客户的产品扫描、NDA 下的 VRM 角色——这些文件不能随便丢进某个在线转换器。而现在的浏览器已经能完成过去必须打开 Blender、Unity 或桌面工具的大部分检查和转换工作。

我们做了 **17 款完全在标签页内运行的 3D / 游戏资产工具**。它们共用一套本地 3D 引擎，只在需要时加载，绝不把模型发到服务器。本文说明每个工具的用途、边界，以及如何串起来用。

## 全览

| 要做的事 | 工具 |
|---|---|
| 看清 GLB 里有什么 | [GLB / glTF 查看器](/zh/tools/glb-viewer/) |
| 批量检查模型 | [GLB 批量体检](/zh/tools/glb-batch-report/) |
| 检查 VRM 角色 | [VRM 角色体检](/zh/tools/vrm-inspector/) |
| 对照设备预算 | [角色性能预算](/zh/tools/avatar-budget-calculator/) |
| 转换格式 | [3D 转换器](/zh/tools/3d-converter/) |
| 渲染缩略图 | [3D 缩略图](/zh/tools/model-thumbnail/) |
| 给 GLB 瘦身 | [GLB 瘦身](/zh/tools/glb-optimizer/) |
| 打包 ORM / MRA | [贴图通道打包](/zh/tools/texture-channel-packer/) |
| 检查平铺接缝 | [无缝贴图预览](/zh/tools/seamless-texture-preview/) |
| 生成法线贴图 | [法线贴图生成](/zh/tools/normal-map-generator/) |
| 预览 PBR 材质 | [HDRI 与 PBR 预览](/zh/tools/hdri-pbr-preview/) |
| GIF 转帧 | [GIF 转精灵表](/zh/tools/gif-to-spritesheet/) |
| 打包图集 | [精灵表打包](/zh/tools/sprite-sheet-packer/) |
| 生成位图字体 | [位图字体生成](/zh/tools/bitmap-font-generator/) |
| 裁剪游戏音频 | [音频裁剪与循环](/zh/tools/audio-trimmer/) |
| 提前发现 UI 问题 | [伪本地化](/zh/tools/pseudo-localization/) |
| 转换旋转与向量 | [3D 数学转换](/zh/tools/3d-math-converter/) |

## 1. 导入之前先检查

3D 管线里最贵的错误，是导入后才发现问题。一个带 5 张 4K 贴图和 180 根骨骼的模型，在工作站上没事，在 Quest 上跑不动。[GLB 查看器](/zh/tools/glb-viewer/)会渲染文件并报告决定性能的数字：三角面、顶点、网格、draw call、材质、贴图尺寸、估算贴图显存、骨骼、morph 和动画片段。

两个细节让它比普通查看器更有用。第一，它会检测 Draco、KTX2、Meshopt 等扩展，让你知道文件是否依赖引擎可能没有的解码器。第二，它会警告常见陷阱——超过 10 万三角面、贴图超过 2048 px、网格缺少 UV、材质过多、骨骼过多。

外包批量验收时，[批量体检](/zh/tools/glb-batch-report/)会对多个文件跑同样的检查并导出 CSV，把「帮我看看这 40 个资产」变成一张能按面数或贴图显存排序的表。解析失败的文件会变成错误行，而不是中断整批。

VRM 值得单独一个工具，因为它承载的不只是几何：元数据、人形骨骼映射、表情和 SpringBone。[VRM 体检](/zh/tools/vrm-inspector/)读取这些结构、渲染角色并输出 JSON 报告，支持 VRM 0.x 与 1.0。它**不**读取 `.unitypackage` 里的 VRChat SDK 组件——那是另一种格式，也是另一个问题。

拿到数字后，[角色性能预算](/zh/tools/avatar-budget-calculator/)会与 Quest 2、Quest 3、移动端、PC VR 和浏览器的参考目标对比。这些是实践目标，不是平台官方上限；贴图显存和 draw call 往往比三角面更关键。

## 2. 不来回打开 DCC 也能转换

外包交付 FBX，资产商店要 GLB，iOS AR 要 USDZ。[3D 转换器](/zh/tools/3d-converter/)读取 GLB、glTF、FBX、OBJ、STL、PLY，写出 GLB、内嵌 glTF 或 USDZ，导出前可在预览里确认朝向和缩放。

这里的诚实提醒最重要。FBX 支持面广但不完美：材质、内嵌贴图和变换动画通常能保留，复杂绑定可能丢失。USDZ 导出面向静态网格和材质，浏览器导出器不支持骨骼动画。内嵌 `.gltf` 会把图片变成 data URI，因此比 GLB 大。

[缩略图渲染器](/zh/tools/model-thumbnail/)是交付的另一半。选择角度、背景和正方形分辨率，就能得到用于商店、文档或评审的干净 PNG。它使用中性棚拍光，不是游戏内光照；要在 HDRI 下出效果图，请用 PBR 预览。

## 3. 不只是减面，而是给资产瘦身

最常用的是 [GLB 瘦身](/zh/tools/glb-optimizer/)：去重、清理未使用节点、焊接顶点、可选动画重采样、缩小贴图并应用 Meshopt 压缩。一个 3.6 MB、带 5 张 2K 贴图的测试模型，降到 1024 px 加 Meshopt 后约 850 KB，减少 77%。

两个边界必须说清。输出使用 `EXT_meshopt_compression`，Three.js 和 Babylon.js 支持，但部分 Unity/Unreal 导入器不支持，请在目标引擎验证。另外，Draco **输入**会解码，但不提供 Draco **输出**：可靠的 Draco 编码需要较重的原生编码器，装不进浏览器标签页。

收益最大的通常是贴图。[通道打包](/zh/tools/texture-channel-packer/)把遮蔽、粗糙度、金属度合成一张 RGBA，就是 glTF 期望的 ORM 布局，也提供其他管线用的 MRA 预设。[无缝预览](/zh/tools/seamless-texture-preview/)把平铺偏移 50% 并给边缘差异打分，让接缝在铺到地板之前就暴露。[法线贴图生成](/zh/tools/normal-map-generator/)从高度图生成切线空间法线，可选 OpenGL / DirectX 绿色通道约定。

材质确认用 [HDRI 与 PBR 预览](/zh/tools/hdri-pbr-preview/)：把基础色、法线、粗糙度、金属度和 AO 贴到球体上，在真实环境下观察。刻意用球体，是为了排除形状和 UV 干扰，只看贴图本身。

## 4. 游戏的 2D 与音频

不是所有资产都是网格。[GIF 转精灵表](/zh/tools/gif-to-spritesheet/)遵循 GIF 的 disposal 规则解码每一帧，输出 PNG 精灵表和 JSON 帧表。[精灵表打包](/zh/tools/sprite-sheet-packer/)用货架算法把散图打包，支持间距、2 的幂高度和占用率显示。两种 JSON 都是通用帧表，容易适配 Unity、Godot、Phaser 或自研加载器。

[位图字体生成](/zh/tools/bitmap-font-generator/)把系统字体渲染成透明背景的白色字形图集，并写出 BMFont 的 `.fnt`。它是经典位图字体，不是 SDF：在渲染字号下清晰，但不是任意字号都清晰。拉丁 UI 通常够用；中日文请只生成游戏实际用到的字。

游戏音频很少刚好是需要的长度。[音频裁剪](/zh/tools/audio-trimmer/)显示波形、设置起止、试听循环，并导出带短淡入淡出的 16 位 WAV。它不是 DAW，但足以处理「3 分钟文件里只有 0.2 秒脚步」的问题。

最后，[伪本地化生成器](/zh/tools/pseudo-localization/)是 QA 工具，不是翻译工具。它给 UI 字符串加注音并膨胀 30–40%，让被截断的按钮、硬编码英文和拼接句子在付钱翻译之前暴露。JSON 模式只转换值，键和数字保持不变。

## 5. 会反复打开的小数学工具

[3D 数学转换](/zh/tools/3d-math-converter/)让欧拉角、四元数和轴角保持同步，并附带向量点积、叉积、长度和归一化。欧拉顺序为 three.js 默认的 XYZ；Unity 用 ZXY，Unreal 用 ZYX，跨引擎迁移请转换四元数而不是欧拉三元组。

## 诚实说明的限制

- **第一个 3D 页面会加载约 1 MB 引擎。** 同一标签页之后会复用。这也是工具分成多个页面、而不是一个巨大应用的原因。
- **真正的上限是浏览器内存。** 200 MB 的模型在桌面能开，在手机上可能失败。超过 50 MB 会警告，但工具无法超过设备本身。
- **Meshopt 不是万能格式。** 优化后的 GLB 请在目标引擎验证再发布。
- **FBX 和 USDZ 是尽力而为。** 复杂绑定、自定义着色器和压缩贴图可能无法保留。
- **VRM 体检不是 VRChat 等级判定。** 等级取决于 SDK 组件和最新阈值。
- **暂不支持 KTX2 编码。** 查看器能解码 KTX2 输入；编码需要较大的 WASM 编码器，暂未做成一键工具。

## 常见问题

{{< faq-schema >}}
[
  {"q": "我的 3D 模型会上传到服务器吗？", "a": "不会。每个工具都用浏览器的 File API 读取文件并在标签页内处理。本站没有接收模型数据的后端。首次访问下载的是 3D 引擎，不是你的资产。"},
  {"q": "转换器支持哪些输入输出格式？", "a": "读取 GLB、glTF、FBX、OBJ、STL、PLY，写出 GLB、内嵌 glTF 或 USDZ。FBX 和 USDZ 是尽力而为，材质和动画请在目标引擎中验证。"},
  {"q": "瘦身工具支持输出 Draco 吗？", "a": "不支持。Draco 输入会解码，输出使用 Meshopt 压缩加量化。Draco 编码需要较重的原生编码器，在浏览器标签页里不够可靠。"},
  {"q": "可以不上传就检查 VRM 角色吗？", "a": "可以。VRM 体检工具在本地读取 VRM 0.x 和 1.0 的元数据、人形骨骼、表情、SpringBone 和性能数据，并可导出 JSON 报告。"},
  {"q": "这些工具能在手机上用吗？", "a": "2D 工具和较小的 GLB 检查可以在现代手机上运行。大模型和贴图密集的场景受手机内存限制，超过 100 MB 请用桌面浏览器。"},
  {"q": "为什么工具分成很多页面？", "a": "每个页面只加载自己需要的库。精灵表工具不该下载 3D 引擎，贴图打包器也不该下载 VRM 解析器。拆分能让每个页面更快，也让体积更诚实。"}
]
{{< /faq-schema >}}

## 从哪里开始

如果只有一个模型，想知道它能不能用，打开 [GLB 查看器](/zh/tools/glb-viewer/)。如果是一整个文件夹，用[批量体检](/zh/tools/glb-batch-report/)。如果文件太重，先过一遍[瘦身](/zh/tools/glb-optimizer/)，再用查看器复查。

[工具中心](/zh/tools/)现在按用途整理了 83 款浏览器工具：3D 与游戏资产、PDF、对比、开发者、图片、音频、视频和日常计算。它们遵循同一条规则——文件留在你的机器上。
