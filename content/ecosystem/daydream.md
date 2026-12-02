---
name: Daydream
url: https://daydream.live
description: Music and sound effects from a description, and a score for your video, with stems and cleared for commercial use.
categories:
  - Music
  - Generative
  - API
logo: daydream.svg
order: 1
madeBy: Livepeer Inc
twitter: https://x.com/DaydreamLiveAI
github: https://github.com/daydreamlive/DEMON
contact: hello@daydream.live
docs: https://gen.daydream.live/docs
support: https://discord.com/invite/mnfGR4Fjhp
terms: https://daydream.live/terms
privacy: https://daydream.live/privacy-policy
---

## Overview

Daydream makes music and sound effects from a description, and scores your video. Describe a song in [Daydream Studio](https://daydream.live) and it plays in seconds as five parts (drums, bass, guitar, keys, other) that you change by chatting: "make the drums looser", "slower and darker". Add a video up to a minute long and it comes back with its music, its sound effects or both. Every song is instrumental, up to two minutes or a seamless loop, and royalty-free for commercial use on every plan, the free one included.

It costs nothing to start: 5 free songs your first week, then 2 every week, then 5¢ a song in credit packs from $3 for 60. Your first video is free, then 30 credits for music or sound effects, or 35 for both.

## What you can make

- **Songs with stems:** the mix as an MP3 and a WAV, and five lossless stems that add up to it exactly. Redo one stem and the other four stay as they are.
- **Sound effects:** describe a sound with no music in it ("heavy rain on a tin roof") and get one stereo take up to 30 seconds.
- **A score for a video:** send an MP4, MOV or WebM up to a minute and 200 MB, and get the audio back, plus the video with it on.
- **Samples from your own audio:** DreamSampler, a VST3 plugin, makes new royalty-free material from a riff, a vocal or a field recording, with the controls on faders, knobs and MIDI hardware, and responds in about 81 ms.

## Where it works

- **[The music generator](https://gen.daydream.live):** in the browser, no install or GPU.
- **[An HTTP API](https://gen.daydream.live/docs):** POST a description, poll, download the MP3, WAV and stems. 5¢ a song, or $0.05 in USDC over HTTP 402 with no account.
- **An MCP server** at `https://gen.daydream.live/mcp` for Claude, Claude Code, Codex and Cursor, and the Daydream app in ChatGPT.

## Developer surface

- **DEMON:** the diffusion-native audio engine behind every Daydream instrument, open source and self-hostable, with sub-100ms parameter latency on a single consumer GPU
- **Supported models:** ACE-Step v1.5 (2B turbo and 5B XL turbo) today, with Stable Audio 3.0 and Magenta RT2 announced
- **A TouchDesigner operator** alongside the browser app, the VST3 plugin, the API and the MCP server, all on hosted infrastructure

## Powered by Livepeer

Daydream's hosted inference is powered by Livepeer's GPU network. Workloads are routed to independent orchestrators, giving builders elastic, cost-efficient real-time inference without a centralized provider.
