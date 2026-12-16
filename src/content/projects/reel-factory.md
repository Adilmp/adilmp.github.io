---
title: "Reel Factory"
shortName: reels
tagline: "An idea goes in and a finished vertical video comes out."
role: "Built the video pipeline: script, voices, captions, 3D scenes and compositing."
summary: "I built a pipeline that turns an idea into a narrated vertical video with timed captions and 3D scenes."
highlight: "40+ reels · 29 templates"
tier: overview
order: 5
visibility: private
status: shipped
stack: ["FFmpeg", "Whisper", "Blender", "Python", "faster-whisper", "Chatterbox"]
links:
  - label: "Reels"
    url: https://drive.google.com/drive/folders/1VA7VemmtiTizIysJdBlgzjE0NzBuevYL?usp=sharing
---

## The problem

A short narrated video takes a script, voices, captions, scenes and editing. I wanted one pipeline for all of it.

## What I built

An LLM writes the script. Text to speech renders several voices, including local voice cloning. Whisper word timestamps line the captions up with the speech, Blender renders the 3D scenes and FFmpeg composites a finished 9:16 video. So far that is 29 templates and 40+ reels.
