- **Target**: the text-only kinetic intro at 1:21.6–1:33.0 of `ScreenRecording_12-12-2026_09-41-59_1.MP4` (Major's screen recording of an Instagram reel), cropped to the reel at x=0, y=250, w=1290, h=2293 (9:16), analysed at 30 fps and 540 px wide.
- **Destination**: `library/motion/kinetic-intro/`, a standalone Remotion 4.0.540 package (the same version as MAIM ABC Studio), composition `MaimKineticIntro`, 1080×1920, 30 fps.
- **Fidelity**: **mixed**. The motion is cloned motion-faithful: sequence, cut times within ±80 ms, the dot's travel, the easing family. Additions and changes: MAIM type (Archivo 900/700, JetBrains Mono), MAIM ivory and ink, the RUN IT BACK red dot `#E0352B`, and Major's copy.

## Measured timeline (`ref/track.json`, t = seconds from the start of the reference)
Measured per frame: red-pixel area and centroid (the dot), dark-ink bounding box (the text), and frame difference (the cuts). y is normalised to the top 86 % of the frame.

| # | Element / property | Start | End | From → to | Easing / notes |
|---|---|---|---|---|---|
| 1 | Stat "200+" appears | 0.03 | 0.17 | slides up into place | ease-out, about 4 frames (also the reel's transition) |
| 2 | Dot inside the "0": size | 0.10 | 1.90 | r ≈ 1.3 % → 2.4 % of the width | slow growth, slight wobble |
| 3 | Dot becomes a full-screen red wipe | 1.90 | 2.00 | r → covers the frame | ease-in, 3 frames |
| 4 | Red hold | 2.00 | 2.30 | full red | — |
| 5 | Red collapses to the dot on the "i" of "Hi" | 2.30 | 2.50 | full → r ≈ 2 % at (0.655, 0.385) | ease-out, 6 frames; "Hi" visible from 2.30 |
| 6 | Dot hop above the "i" | 2.70 | 3.10 | cy 0.385 → 0.288 → back | ease-out up, ease-in down |
| 7 | Dot leaves to the top right | 3.20 | 3.30 | → (0.893, 0.185) | ease-in |
| 8 | "Hi" blur-out | 3.30 | 3.37 | ink 12k → 1.3k | 2 frames, blur and fade |
| 9 | "Hi, I'm" (line 1, top left, x 0.03, y 0.31) | 3.47 | — | hard cut | dot swoops to its end at 3.43–3.53 |
| 10 | Line 2, name, word by word | 3.93 | 4.00 | 3 words, 1 frame apart | dot rides the last word, 2-frame slide |
| 11 | Line 3, role | 4.43 | 4.50 | word by word | dot rides |
| 12 | Lines clear | 4.93 | 4.93 | hard cut | dot floats left to (0.115, 0.407) by 5.03 |
| 13 | "I design / digital / products." word by word (x 0.10, y 0.36) | 5.20 | 5.70 | 3 beats at 5.20, 5.43, 5.70 | dot is the full stop |
| 14 | Lines exit up and left | 6.17 | 6.27 | y 0.36 → 0.20, fade | 3 frames; dot to (0.065, 0.188) |
| 15 | List label and counter appear | 6.40 | — | hard cut | mono, small |
| 16 | 10 list items, hard cuts | 6.47 | 9.47 | starts at 6.47, 6.70, 6.93, 7.20, 7.47, 7.97, 8.47, 8.73, 8.97, 9.23 | 1-frame overlap at each cut; dot slides to each word's end in 2 frames |
| 17 | List clears; dot grows and centres | 9.47 | 9.50 | r → about 2× | — |
| 18 | Dot bounce | 9.50 | 10.33 | centre → bottom (cy 0.885 at 10.0) → centre | gravity-like: ease-in down, ease-out up |
| 19 | Black circle wipe from the dot | 10.57 | 10.63 | r 0 → covers the frame | 2 frames, ease-in |
| 20 | Closer on black, word by word, dot as full stop | 10.80 | 10.93 | 4 frames | dot slides right with each word |
| 21 | End hold | 10.93 | 11.40 | — | — |

## Additions (MAIM)
- Copy: "2012" with the label BUILDING SINCE → "Hi" → "Hi, I'm / Major Dream Williams / AI translator." → "I make / AI make / sense." → WHAT I'VE BUILT IN plus 10 items → on black: LIKKLE BY LIKKLE, / "we build the future."
- Type: Archivo 900 (display), Archivo 700 (lists), JetBrains Mono 500 (labels and counter).
- Colour: ivory `#F7F4EA`, ink `#111110`, dot red `#E0352B`, black `#050505`.
