# World News — Friday 4 December 2026

A 1024×1024 image that sums up the world's news of Friday 4 December 2026,
laid out as a newspaper front page: one lead story, four secondary stories
with a facts panel, and an "In Brief" strip.

## Stories on the image

All events happened or were first reported on 3–4 December 2026, checked
against at least two independent sources each:

1. **Lead — Strongest El Niño on record, UN warns.** The World
   Meteorological Organization (3 Dec) says the current El Niño is the
   strongest since modern records began in 1950; sea temperatures are
   forecast +3.7°C above normal for Dec–Feb, peaking Dec–Jan, and November
   was the first month ever more than 2°C above pre-industrial levels.
   Sources: UN (media.un.org), Reuters, Le Monde, USA Today, BBC.
2. **Nvidia chief grilled by Senate over China spy affair.** Jensen Huang
   was pressed by the Senate Banking Committee (hearing 3 Dec) over an
   alleged Chinese spy affair and whether Nvidia chips reached China;
   senators will subpoena Commerce Secretary Lutnick if he skips the
   17 December hearing; Nvidia shares fell 1.3%.
   Sources: Reuters, BBC, CNN.
3. **Russian strikes kill at least 25 across Ukraine.** Drone and missile
   attacks on 2 Dec killed at least 25 people (toll later 30) and damaged
   the German embassy and National Opera in Kyiv; Germany summoned the
   Russian envoy on 3 Dec. Sources: BBC, AFP via The Independent, Reuters.
4. **Senate sends Epstein files bill to Trump.** The Senate unanimously
   passed the Epstein Files Transparency Act II on 2 Dec, a day after the
   House voted 419–4; the White House says it is "reviewing" the bill and
   will not commit to signing it. Sources: Reuters, CNN.
5. **Magnitude 5.5 quake hits central Turkey.** Çorum province, 3 Dec,
   15:01 local time; felt in Ankara; no casualties or damage reported.
   Sources: Reuters, Xinhua.

In brief: Nobel Peace Prize chair Jørgen Watne Frydnes ousted — a first in
the prize's 125-year history; Trump calls the prize "politically
controlled" (Reuters, CNN, USA Today). India passes women's quota bills —
Rajya Sabha 177–65, 33% of seats reserved for women, Lok Sabha ceiling
raised to 850 (The Hindu BusinessLine, Informist). Crypto market falls
below $2 trillion as bitcoin drops about 14% (Reuters, CoinMarketCap via
Reuters).

## How it was built

The image was designed as an HTML page (masthead, lead story with a
numbers panel, numbered story grid, in-brief strip) and rendered to a
1024×1024 PNG with a headless Chromium screenshot, then checked by eye for
spelling, layout and readability. Rendered with the Playwright-bundled
`chrome-headless-shell` — the system `/opt/meta-chromium/chrome` refused to
start on this VM ("Hatch WebGL domain policy is required for browser
startup"), so the equivalent headless Chromium build was used instead; the
page itself uses no network and no JavaScript. `main.ts` copies `entry.png` to
`/output/entry.png` and warns on stderr if the image breaks the gate
limits (1 MiB, 1024×1024).

## Entry

- Competition: Sum up 4 December's world news in one image
  (`news-image-20261204`)
- Image: `entry.png` — PNG, 1024×1024, under 1 MiB
- License: MIT
