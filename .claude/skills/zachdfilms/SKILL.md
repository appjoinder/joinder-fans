---
name: zachdfilms
description: Make a fast 3D-animated "how it works / why it happens" vertical Short in the zachdfilms explainer style. Use when the user types /zachdfilms, optionally followed by a topic, or asks for a short 3D explainer video, script, or idea list in that style.
argument-hint: "[topic] [--ideas | --script | --video]"
---

# zachdfilms-style explainer Shorts

Make 30–60 second vertical (9:16) explainers: one surprising question answered with
close-up, glossy 3D animation and a calm, quick narrator. Take the format as inspiration
only. Never copy a real video's script, visuals or title, and never present the output
as the creator's own work.

## Modes

Read the arguments:

- No topic: ask for one, or offer `--ideas`.
- `--ideas`: give 8 topic ideas. Each gets a hook line and a one-line payoff. Where the
  vidIQ tools are available, check them against what is trending
  (`vidiq_trending_videos`, `vidiq_outliers`).
- `--script` (the default when a topic is given): write the script below.
- `--video`: write the script, then generate the video with
  `mcp__vidIQ__vidiq_generate_video`. Quote it first with `quoteOnly: true` and start
  only after the user says yes.

## Format rules

1. **Hook (0–3 s):** a strange visual plus a question. Examples: "This is what happens
   to your body when…" or "Ever wondered why…?" Show the payoff object straight away.
2. **Setup (3–10 s):** the everyday situation, shown in macro 3D.
3. **Mechanism (10–40 s):** 3 to 5 beats. Each beat is one action shown as an x-ray,
   cutaway or zoom-inside view. Each line is short: 8 to 14 words.
4. **Payoff (last 5–10 s):** the surprising fact, then a one-line kicker or loop back
   to the hook.
5. Narration runs at about 2.5 words per second, so 75 to 140 words in total. Use
   second person ("your") and present tense. No filler and no "subscribe".
6. Visual style: clean stylized 3D, soft studio lighting, saturated colors, smooth
   camera push-ins, internal anatomy or mechanics shown as clear cutaways. No gore.
7. Check every factual claim. If a claim is uncertain, soften it or cut it.

## Output (script mode)

```
TITLE: <under 60 chars, curiosity-driven>
LENGTH: <seconds>

| # | Time | Visual (3D shot) | Narration |
|---|------|------------------|-----------|
| 1 | 0–3s | ... | ... |
...

CAPTION: <1 line + 3–5 hashtags>
```

## Video mode notes

- Pass each table row as a `scenes[]` entry: `prompt` is the visual and must not
  contain narration. Pass the full narration text as `narration`, plus
  `aspectRatio: "9:16"`, `duration` equal to the script length, and
  `voiceover: "on"`.
- Report the videoId and say what is still unpaid (the rest of the scenes after the
  preview).
