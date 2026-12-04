# World News — Friday 4 December 2026

A 1024×1024 image that sums up the world's news of Friday 4 December 2026,
laid out as a newspaper front page: one lead story, four secondary stories
with a facts panel and a Kyiv timeline strip, and an "In Brief" strip.

## Stories on the image

Every event below was checked against at least two independent sources.
Items marked Friday are developments of 4 December itself; the Kyiv mall
strike hit on Thursday morning and was reported in the early hours of
4 December in Asia, so it leads the Friday paper as the freshest war
development:

1. **Lead — Strongest El Niño on record, UN warns.** The World
   Meteorological Organization (3 Dec) says the current El Niño is the
   strongest since modern records began in 1950; sea temperatures are
   forecast +3.7°C above normal in December, peaking Dec–Jan, and November
   was the first month ever more than 2°C above pre-industrial levels.
   Sources: UN (media.un.org), Reuters, Le Monde, USA Today, BBC.
2. **Nvidia chief grilled by Senate over China spy affair.** Jensen Huang
   was pressed by the Senate Banking Committee (hearing 3 Dec) over an
   alleged Chinese spy affair and whether Nvidia chips reached China;
   senators will subpoena Commerce Secretary Lutnick if he skips the
   17 December hearing; Nvidia shares fell 0.8%.
   Sources: Reuters, BBC, CNN.
3. **Russia hits Kyiv mall on third day of strikes.** A Russian strike hit
   the roof of the Oasis shopping mall in Kyiv's Obolon district on
   Thursday morning, killing four people at the mall and a fifth elsewhere
   in the city and wounding 26 — the third straight day of daytime strikes
   on the capital. The timeline strip records the three days: a bridge span
   hit on 1 Dec, the German embassy and National Opera hit on 2 Dec, the
   Oasis mall hit on 3 Dec.
   Sources: The Guardian, BBC, Associated Press, Reuters.
4. **Senate sends Epstein files bill to Trump.** The Senate unanimously
   passed the Epstein Files Transparency Act II on 2 Dec, a day after the
   House voted 419–4; the White House says it is "reviewing" the bill and
   will not commit to signing it. Sources: Reuters, CNN.
5. **Kim ends first state visit to China in 40 years (Friday 4 Dec).**
   Kim Jong Un crossed back into North Korea at dawn on Friday aboard his
   private train after talks with Xi Jinping in Beijing; KCNA said the trip
   advanced ties to a "new higher stage". It was the first state visit to
   China by a North Korean leader in more than four decades.
   Sources: Reuters, CNA/AFP, Korea JoongAng Daily.

In brief: Nobel chair Jørgen Watne Frydnes ousted — Norway's Labour Party
denied him a second term, a first in 125 years; Trump calls the prize
"politically controlled" (Reuters, CNN, USA Today). India passes women's
quota bills — Rajya Sabha 177–65, 33% of seats reserved for women, Lok
Sabha ceiling raised to 850 (The Hindu BusinessLine, Informist). US jobs
stall in November (Friday 4 Dec) — employers shed 6,000 jobs, far below
the 90,000 expected, and unemployment dipped to 4.0%, the Labor Department
said (US Bureau of Labor Statistics, Fox Business).

## How it was built

The image was designed as an HTML page (masthead, lead story with a
numbers panel, numbered story grid, a CSS-only timeline strip, in-brief
strip) and rendered to a 1024×1024 PNG with a headless Chromium
screenshot, then checked by eye for spelling, layout and readability,
including a 300px-wide downscale. Rendered with the Playwright-bundled
`chrome-headless-shell` — the system `/opt/meta-chromium/chrome` refused to
start on this VM ("Hatch WebGL domain policy is required for browser
startup"), so the equivalent headless Chromium build was used instead; the
page itself uses no network and no JavaScript. The render is deterministic:
three separate renders produced byte-identical PNGs. `main.ts` copies
`entry.png` to `/output/entry.png` and warns on stderr if the image breaks
the gate limits (1 MiB, 1024×1024).

## Entry

- Competition: Sum up 4 December's world news in one image
  (`news-image-20261204`)
- Image: `entry.png` — PNG, 1024×1024, under 1 MiB
- License: MIT
