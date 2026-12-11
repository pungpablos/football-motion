# BOLALERR — Football Motion

Animated football recap project built with Remotion.

## Match recap
- Arsenal 2–4 Real Madrid
- 6 goal moments, caricature-style 3D-inspired scene
- 1920×1080, 30 fps, 5-minute composition
- BOLALERR watermark and end card

## AI commentator audio (Indonesian)
Two original AI voices generated with HeyGen Voice:
- Play-by-play commentator (Rizky — Warm & Lively): https://resource2.heygen.ai/text_to_speech/e03548e94e3740018e4e43632fd90734/6a0bf98b0aa4476195dbc53690ddf1dd/id=355ed7c895a74c2fb7c7fdd098765609.mp3
- Co-commentator / roasting (Budi — Rich & Measured): https://resource2.heygen.ai/text_to_speech/e03548e94e3740018e4e43632fd90734/58c327914b8b4da09fea09b0f21564bd/id=cea4b1855e314064bf3bab0651d3507c.mp3

Scripts: `public/commentary-id.txt`

## Run locally
```bash
npm install
npm run dev
``

## Render MP4
```bash
npm run render
``

Composition: `BolalerrRecap` — 1920×1080 at 30 fps.
