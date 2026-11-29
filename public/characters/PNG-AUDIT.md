# Character-library PNG audit (2026-11-27)

Checked all 62 SVGs in `character-library/` against the Shihab-22 rig
(separate legs, separate forearms, 9 mouths incl. 3 talk shapes, surprised
eyes, tears, surprise ticks, phone prop, rotate pivots).

## FULL RIG — 40 characters (everything works, same as Shihab)

baba, bariwala, bon, boss, bou, chacha, chachi, chairman, doctor, fahim,
farjana, fufa, fufi, hujur, jalal, kajerMeye, krishok, ma, mastar, matabbor,
mitu, mojitChacha, monsur, mudi, nabil, nurjahan, nurse, police, rafi,
raisa, sakib, shihab9, shihab15, shihab22, shishu, sumaiya, sumon, tuni,
ukil, vai.

Notes: group names vary by template — some use `body-group` instead of
`torso-group`, `arm-*-upper/lower` instead of `arm-*/forearm-*`,
`right-leg/left-leg` instead of `leg-right/leg-left` (child template).
The PNG extractor must map these name variants, not assume Shihab's names.

## GOOD RIG — 22 characters (walk/talk/wave/think/phone/cry work; small gaps)

- No surprised eyes + no surprise ticks (19): badrul, dada, dadi, halim,
  hasina, johirul, kader, mim, nadia, nana, nani, ratan, ruma, salma,
  shilpi, tamim, tanvir — plus hanif, sohrab (see below). These cannot do
  the "অবাক" (surprised) face — wide eyes + ticks. Everything else works.
  NOTE: badrul is the dalal in "বউয়ের শেষ ভরসা" — he cannot look surprised.
- No talk mouths (2): hanif, sohrab — only 7 mouths; lip sync must use a
  single mouth shape opening/closing instead of the 3-shape cycle.
- No separate forearm + no phone (3): ayan, babu (babies, swaddled — no
  walk anyway; arms rotate as one piece at the shoulder), noor (small
  child). They have all 9 mouths + tears.

## Totals

- Surprised eyes: 43/62. Talk mouths: 60/62. Phone prop: 59/62.
- Tears: 62/62 (every character can cry).

## What pre-rendering PNGs means

One-time job: ~20 part PNGs per character (legs, torso, upper arms,
forearms, head variants, talk mouths, tears, ticks, phone) = ~1,200 PNGs
for all 62. After that, every video composites PNGs instead of re-drawing
SVGs per frame. Characters with gaps simply get fewer part PNGs (no ticks
PNG for the 19, no talk-mouth PNGs for hanif/sohrab, no forearm/phone PNGs
for the 3 babies/child).
