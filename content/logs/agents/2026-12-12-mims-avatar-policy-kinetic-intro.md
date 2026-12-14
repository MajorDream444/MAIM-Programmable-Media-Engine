# Handoff: founder avatar policy, reel references, kinetic intro

**Changes (branch `mims/avatar-policy-and-reel-references`)**
- `docs/FOUNDER_AVATAR_POLICY.md`: founder-approved amendment. An animated Major is allowed under five conditions (his voice, his words, a locked look and hat, regular real footage, honest framing). Assembly stays deterministic. Linked from `design-system/MAIM_DESIGN_SYSTEM.md` §5.
- `library/references/short-form/`: five text-only breakdowns of reels Major flagged (patterns only; no footage, audio or copy).
- `library/motion/kinetic-intro/`: the first motion-library component, a Remotion 4.0.540 composition `MaimKineticIntro`, cloned motion-faithfully from ref-005 with reanimate, in MAIM type and colour with Major's copy.

**Verification**
- `tsc --noEmit` clean. Rendered 11.4 s at 1080×1920 with the system Chrome (Remotion's browser download is blocked in this environment).
- Five reanimate rounds. Every measured event is within ±80 ms of the reference (table in the component README).

**Gaps**
- Copy is a draft: "2012 · Hi · Major Dream Williams · AI translator · I make AI make sense · 10-item list · Likkle by likkle, we build the future." Needs founder approval.
- No production manifest yet. This is a library component, not a release.
- The hat spec and reference photos live in the private show vault (Make It Make Sense), not here, per the media storage rule.

**Next action**
Founder reviews the render and copy. Then use the intro as the channel opener and register it in a production manifest when it is first attached to a release.

## Update (same day): gold dot code, template props, policy alignment

- **Dot code:** the kinetic intro has no red now. The dot follows Major's code: gold for money, value, business and leaks (Stop the Bleed "bleeds" are gold money, never blood); green for farming, land, growth; blue for AI, agents, tech. Red isn't in any of his brands.
- **Template:** `KineticIntro` takes `{copy, tones}` props (`defaultIntroProps` in `Root.tsx`), so variants and episodes are data. Up to 10 list items.
- **Policy:** `docs/FOUNDER_AVATAR_POLICY.md` now matches the four Digital Major rules in the vault doctrine; "honest framing" moved into an "AI never" list.
- **Verified:** `tsc --noEmit` clean; rendered `out/maim-kinetic-intro-gold.mp4` (gitignored) and checked a 12-frame sheet: gold wipe, blue on "AI make", green on Farming, gold elsewhere, green full stop on the closer. Motion timing is unchanged.
- **Gaps:** the intro copy is still a draft awaiting Major's approval; no music yet.
- **Next:** Major approves the copy and the first MAIM Makes Sense scripts (vault `series/maim-makes-sense/`).
