# news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/roserosie010820-pixel/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/roserosie010820-pixel/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A program that draws one image summing up the world news of Sunday 29 November 2026: a newspaper front page with 41 stories from 10 regions (Ukraine, United States, Europe, Middle East, East Asia, South Asia, China, Latin America, Africa, Oceania), led by Spain's snap general election, rendered with a software rasterizer and a hand-built 5x7 bitmap font, then encoded as PNG. Node 22, standard library only, no network, deterministic — two runs write the same bytes.

All 41 stories were first reported on 29 November 2026 and cross-checked across Reuters, Al Jazeera, AP, BBC, The Hindu, The Times, Nikkei, Inquirer, Yonhap/AFP, eNCA, RFI, Benin Web TV, AfricaFrontPage, euronews and others. A one-line UTC timeline along the bottom lists six events by their verified UTC reporting hour.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
