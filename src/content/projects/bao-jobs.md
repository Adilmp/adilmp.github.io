---
title: "Bao Jobs"
shortName: bao
tagline: "A live job platform that only shows roles open where you live."
role: "Built and run solo: collectors, database, product and site."
summary: "I found that 85% of “remote” jobs on Bao had country restrictions. I built a filter that only shows roles open where you live."
highlight: "Solo product · 790k+ listings"
tier: overview
order: 1
visibility: private
status: shipped
period: "Since November 2026"
stack: ["Python", "PostgreSQL", "Next.js", "asyncio", "LLM APIs"]
links:
  - label: "Live site"
    url: https://baojobs.pro
---

## The problem

A job marked remote often limits which countries can apply. I found that 85% of the remote jobs on Bao did.

## What I built

Async Python collectors keep 790k+ live jobs from 28k companies fresh in PostgreSQL. Bao asks where you live and shows only the jobs open there. Those counts are a snapshot from my CV.

It also tailors a CV with open-weight models on Groq and Cloudflare, with a fallback chain and spend logging. A server-side check blocks anything that is not in the real CV. Speedrun fills up to 20 tailored applications through a Chrome extension, and voice interview practice uses Whisper.
