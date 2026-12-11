---
title: "Audio Trimmer & Loop Point Finder"
date: 2026-12-11
lastmod: 2026-12-11
description: "Trim a sound effect, set a clean loop region and export a 16-bit WAV for Unity, Unreal, Godot or the web. Decoded locally."
tags: [audio trimmer, loop point finder, wav editor, game audio, sound effect trim, loop sound]
categories: ["Tools"]
draft: false
authors: ["AI Forward"]
slug: "audio-trimmer"
faq:
  - q: "Does it support MP3?"
    a: "Yes, if the browser can decode it. The output is WAV, so there is no additional lossy generation."
  - q: "How do I avoid a click at the loop point?"
    a: "Place both markers near zero crossings and use a short fade (5–20 ms). Then listen to the loop several times before exporting."
  - q: "Can I export OGG or MP3?"
    a: "No. Browsers do not expose a reliable MP3 encoder. Export WAV and compress in your engine or an audio tool."
related: [audio-speed, audio-waveform, video-extract-audio, audio-recorder]
---
Game audio rarely arrives at the right length. A footstep is 0.2 seconds inside a 3-minute export; an ambience needs a loop that does not click. Load the file, drag the start and end, preview the loop, and export a trimmed WAV.

<!--more-->

{{< audio-trimmer >}}

## What it does

- Waveform display with selection region
- Start/end sliders and selection duration
- Fade in/out to avoid clicks
- Loop preview of the selected region
- 16-bit PCM WAV export at the original sample rate

## Good to know

- MP3, OGG, WAV, M4A and WebM are decoded by the browser; the export is always uncompressed WAV.
- A good loop starts and ends at zero crossings with matching ambience. The fade helps, but does not fix a mismatched loop.
- For very long files, trim in chunks; decoding holds the whole track in memory.
- Unity and Unreal import WAV directly; compress to Vorbis or ADPCM inside the engine after trimming.
