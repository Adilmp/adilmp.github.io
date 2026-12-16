---
title: "Bao Jobs"
shortName: bao
tagline: "A live AI job platform: jobs open where you live, CV tailoring that cannot invent facts, and auto-filled applications."
role: "Built and run solo: collectors, database, product and site."
summary: "A live AI job platform I built and run solo. It shows only jobs open where you live, tailors your CV without inventing facts, and Speedrun fills up to 20 applications through a Chrome extension."
highlight: "790k+ jobs · 28k companies · solo"
tier: overview
order: 1
visibility: private
status: shipped
period: "Since November 2026"
stack: ["Python", "PostgreSQL", "Next.js", "asyncio", "LLM APIs", "Chrome extension", "Whisper"]
links:
  - label: "Live site"
    url: https://baojobs.pro
---

## The problem

A job marked remote often limits which countries can apply. I found that 85% of the remote jobs on Bao did.

## What I built

- **Live jobs.** Async Python collectors keep 790k+ live jobs from 28k companies fresh in PostgreSQL. Those counts are a snapshot from my CV.
- **Jobs open where you live.** Bao asks where you live and shows only the jobs open there.
- **CV tailoring that cannot invent facts.** An LLM tailors your CV for each job. A server-side check blocks anything that is not in your real CV. It runs on open-weight models through Groq and Cloudflare, with a fallback chain and spend logging.
- **Speedrun.** A Chrome extension fills up to 20 tailored applications for you.
- **Interview practice.** Voice interview practice uses Whisper.
