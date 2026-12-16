---
title: "LangGraph job screening"
shortName: job-triage
tagline: "Job screening that spends local model calls carefully and waits for a human."
role: "Built the screening graph, API, queue and evaluation harness."
summary: "I added a classifier before a local LLM and kept a human approval step. This cut model calls by 46%."
highlight: "46% fewer LLM calls"
tier: overview
order: 4
status: shipped
stack: ["LangGraph", "Redis", "Postgres", "FastAPI", "SQLAlchemy"]
repos:
  - name: job-triage
    ref: b09a0076ae7c70797312c8c70e88ab14ae5d0e05
    role: primary
links:
  - label: "Code"
    url: https://github.com/Adilmp/job-triage
---

## The problem

Reading every job post with a local language model is slow, and a model should not shortlist a job by itself.

## What I built

A LangGraph workflow that pulls posts from company career boards, runs a classifier first and sends posts to a local LLM for a closer read. It pauses for a human before anything is shortlisted. A Postgres checkpointer keeps the pause through restarts, and Redis holds the work queue.

## How I tested it

On 250 hand-labeled jobs, AUC rose from 0.78 to 0.90 and the workflow made 46% fewer LLM calls. These two results come from my CV. The public code is an earlier version that does not include them.
