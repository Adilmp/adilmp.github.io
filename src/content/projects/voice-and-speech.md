---
title: "Voice and Speech AI"
shortName: voice
tagline: "A phone agent for patient registration and a pipeline for Urdu lectures."
role: "Built the FastAPI tools behind the phone agent and the lecture pipeline."
summary: "I built a phone agent for patient registration and a pipeline that translates Urdu lectures into English text."
highlight: "4 voice tools · 30 tests"
tier: overview
order: 6
status: shipped
stack: ["Vapi", "FastAPI", "Whisper", "Python", "FFmpeg"]
repos:
  - name: voice-patient-registration
    ref: 7c36566aba065970726978a91de95e277a147ade
    role: primary
links:
  - label: "Code"
    url: https://github.com/Adilmp/voice-patient-registration
---

## The problem

Registering a patient by phone means turning speech into records that are valid and not duplicated. Urdu lectures have a different problem: the content is locked in audio.

## What I built

On the phone agent, Vapi handles speech to text, the language model and text to speech. It calls 4 tools on my FastAPI webhook that validate, de-duplicate and save patient records, with 30 tests.

The lecture pipeline extracts audio with FFmpeg, transcribes it with Whisper large-v3 (with an int8 faster-whisper fallback) and translates the text into English with a language model. The code link covers the phone agent only.

## What is not done

The registration API has no authentication or rate limiting, and appointment booking is mocked. It should only hold test data as it stands.
