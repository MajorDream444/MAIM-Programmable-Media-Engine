# Founder Avatar and Animated-Series Policy

Status: founder-approved amendment, 2026-12-12
Amends: `design-system/MAIM_DESIGN_SYSTEM.md` §5 (generative footage) and the media director's "generative footage selectively, never as the assembly engine" rule.

## Why

MAIM now runs formats where an animated Major is the host:

- **Make It Make Sense**, an animated edutainment micro-drama (Major as the matchmaker).
- **Host-explainer shorts**, where an animated Major in the hat narrates one ABC idea while a diagram builds.

These need generated footage as their primary picture. The founder wants AI used to keep his character and his calling sign, the woven palm hat, consistent at volume. It is never used to make "AI slop" or to speak for him.

## The rule

An **animated Major** ("Digital Major") is allowed when **all four** hold. These match Amendment 1 of the Media Engine vault's `Doctrine.md` and the MIMS vault's `_config/digital-major.md`.

1. **His voice.** He is voiced by Major's own voice (recorded, or his approved personal voice model).
2. **His words.** He says only what Major wrote or approved, recorded per episode as `major_lines_approved: true`. AI never invents Major's opinions, claims or stories.
3. **His look, locked.** His face, build, wardrobe and **the hat** match the approved references. The hat spec lives in the show vault (`_config/cast/hat.md`): a hand-plaited palm crown spiralling at the top, a wide scalloped brim, dried sage-tan. A take that drifts from it is rejected.
4. **Real Major on screen regularly.** Every series regularly includes real footage of Major, and of the real hat or its maker weaving it, so viewers know there is a real person behind the avatar.

### AI never
- passes Digital Major off as live footage of something that didn't happen (he's always presented as an animated version of Major);
- puts words, endorsements or claims in his mouth that he didn't approve;
- redesigns the hat or his look to suit a model;
- generates any other real person.

## What stays the same

- **Assembly is still deterministic.** Generated clips are *source footage*. Remotion and FFmpeg do the cutting, captions, cards and final assembly.
- **Founder-led films** (talking to camera, teaching, documentary) still use real performance as the anchor. This policy covers animated series and host-explainers only.
- **Other real people** are never generated. Show characters are composites (see the show vault's `_config/composite-rule.md`).
- Publishing rules, routing, manifests and approvals are unchanged.

## Using other creators as references

Studying other creators' reels for pacing, structure and motion is allowed. Copying them isn't.

- Write down the *pattern* (timing, structure, device) in `library/references/`, credited.
- Rebuild motion with our own type, colour, motif and words (for example with the reanimate skill in "clone the motion, ours on top" mode).
- Never reuse another creator's footage, audio, copy, characters, logos or likeness.
