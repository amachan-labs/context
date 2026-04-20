# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository nature

This is a **personal context repository**, not a software project. It holds Japanese-language Markdown documents that describe the owner (personality profile, astrology reading) and source material from their work (meeting transcripts and summaries). There is no build system, package manager, test suite, lint config, or source code — only `.md` files at the repo root.

Do not scaffold tooling (package.json, CI, linters, test runners) unless the user explicitly requests it.

## Current files

- `ayanoseikaku.md` — MBTI INTP-A personality profile of the owner.
- `四柱推命_19910802.md` — Four Pillars of Destiny (四柱推命) reading for birth date 1991-08-02. Note the date in the filename is the subject's birth date, not a document date.
- `amon_mtg0219.md` — Long-form Zoom meeting transcript for the company "アモン" (Amon) franchise business. The file has two distinct sections:
  1. Raw timestamped transcript (speaker + `HH:MM` or `HH:MM:SS` timestamp, then utterance). This is verbatim auto-transcribed Japanese and contains recognition errors (misheard names, garbled phrases).
  2. A structured summary starting at the line `==== 整理版議事録（要約）====` (~line 1304), organized as numbered `###` sections covering settlement with the Marugame store, royalty revisions, franchise model direction, funding, and 5W1H action items. Action items are tagged `[決定]` (decided) or `[名前]` (attributed to a person).

Filenames mix ASCII and Japanese (e.g. `四柱推命_19910802.md`). Preserve the existing naming style when adding related files; quote paths containing non-ASCII characters in shell commands.

## Working with the transcript

When the user asks about `amon_mtg0219.md`, prefer the 整理版議事録 summary section for facts, decisions, and owners — the raw transcript above it is noisy. Use the raw transcript only to recover nuance, exact wording, or context that the summary omits. Expect transcription artifacts (e.g. homophone errors in names and amounts) and cross-check numbers against the summary before citing them.

The file is ~1400 lines / ~100 KB. When searching, use Grep with anchors like `^### ` for summary sections or `\[決定\]` for decisions rather than reading the whole file.

## Editing conventions

- All prose is written in Japanese. Match the existing language, tone, and heading depth of the file you are editing; do not translate content to English unless asked.
- Markdown style in existing files uses `#`/`##`/`###` headings, `---` as section separators, bold `**…**` for emphasis, tables for comparisons, and fenced code blocks for ASCII-art diagrams (see the 五行バランス chart and 四柱 table). Follow the same style.
- These files are personal and may contain sensitive information (real names, financial figures, business strategy). Do not push them to any remote other than the existing `origin`, do not share excerpts externally, and do not add third-party integrations that would upload content.

## Git workflow

- Default branch: `main`. The active working branch for Claude-authored changes is `claude/add-claude-documentation-7fHin` (see session instructions); commit and push there unless the user specifies otherwise.
- Single remote: `origin`. Push with `git push -u origin <branch>`.
