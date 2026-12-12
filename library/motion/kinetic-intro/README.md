# MAIM kinetic intro

An 11.4 s, 1080×1920, 30 fps text intro: about 20 hard cuts, carried by one travelling dot that changes colour with the topic (MAIM dot code: gold, green, blue; never red). The motion was cloned (motion-faithful) from a reference reel and checked frame by frame (see [`ref-005`](../../references/short-form/ref-005-text-only-kinetic-intro.md)). The type, colour, dot and copy are MAIM's own.

## Run
```sh
npm ci
npm run studio                       # preview
npm run render                       # → out/maim-kinetic-intro.mp4
# headless Linux without Remotion's own browser download:
npx remotion render src/index.ts MaimKineticIntro out/maim-kinetic-intro.mp4 --browser-executable=/usr/bin/google-chrome
```

## Edit
Everything you'd change is at the top of `src/KineticIntro.tsx`:
- `COPY`: every word on screen. The intro opens on "2012" (the dot sits in its 0), then "Hi" (the dot is the i's tittle), then name and role, the claim, a 10-item list with a counter, and a closer on black.
- `T`: frame timing, measured from the reference. Change it only to retime deliberately.
- `L`: layout (sizes and positions).
- `C`: colours (MAIM ivory, ink, black).
- `TONES` and `DEFAULT_TONES`: the dot code. **Gold** for money, value, business and leaks (a Stop the Bleed "bleed" is gold money, never blood). **Green** for farming, land, growth, legacy. **Blue** for AI, agents, tech. **Never red.** Set one tone per part (`stat`, `intro`, `claim`, `closer`) and one per list item.

## Use it as a template
The composition takes props `{copy, tones}`, so each episode or variant is just data:
```tsx
<KineticIntro copy={{...COPY, list: ['Farming', 'Bitcoin']}} tones={{...DEFAULT_TONES, list: ['green', 'gold']}} />
```
Up to 10 list items (the measured timing has 10 slots). Render a variant from the CLI with `--props='{"copy":…,"tones":…}'` or a JSON file.

The dot's path is computed from real text metrics, so it lands as the full stop after whatever words you write. Keep list items short enough to fit on one line at 108 px.

## Verification (last round)
| Event | Reference | Clone | Error |
|---|---|---|---|
| Colour wipe covers the frame | 1.967 s | 1.967 s | 0 ms |
| Collapse reveals "Hi" | 2.333 s | 2.367 s | +34 ms |
| "Hi" blurs out | 3.333 s | 3.267 s | −66 ms |
| Intro lines clear | 4.933 s | 4.933 s | 0 ms |
| List cuts (detected) | 6.97 / 7.20 / 7.47 / 8.47 | 6.93 / 7.20 / 7.47 / 8.47 | ≤ 34 ms |
| Black wipe full | 10.633 s | 10.633 s | 0 ms |

Pass level: motion-faithful (±80 ms on every step). Spec and method: `.reanimate/kinetic-intro/spec.md`. Reference frames aren't committed: they come from another creator's reel.

## Status
Draft. The copy needs founder approval before any publish (see AGENTS.md).
