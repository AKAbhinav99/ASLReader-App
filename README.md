# SignSpeak AI

A real-time American Sign Language (ASL) fingerspelling reader that runs entirely in the browser. It uses your webcam to detect hand landmarks, classifies them into ASL letters, and speaks the result aloud.

## How it works

1. **Hand tracking** — [MediaPipe Hands](https://github.com/google/mediapipe) (loaded via CDN) tracks 21 3D landmarks per hand from the webcam feed.
2. **Gesture recognition** — [fingerpose](https://github.com/andypotato/fingerpose) scores the landmarks against a set of custom gesture descriptions defined in [`src/GestureLogic.js`](src/GestureLogic.js) for the letters **A, B, C, I, L, V, Y** and a **Thumbs Up** gesture.
3. **Debouncing** — a sign must be detected for several consecutive frames before it's accepted, to avoid flickering between predictions.
4. **Text-to-speech** — the recognized sign is spoken using the browser's `SpeechSynthesis` API ([`src/hooks/useSpeech.js`](src/hooks/useSpeech.js)).

All inference happens client-side — no video or images are sent to a server.

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [MediaPipe Hands](https://github.com/google/mediapipe) for hand landmark detection
- [fingerpose](https://github.com/andypotato/fingerpose) for gesture classification
- [lucide-react](https://lucide.dev/) for icons

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in a browser and grant camera access.

### Other scripts

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build locally
npm run lint      # run ESLint
```

## Usage

Once the camera is running, try signing **A, B, C, I, L, V, Y** or a **Thumbs Up**. When a sign is held steady for about 10 frames, it's shown on screen and spoken aloud (unless muted via the speaker icon).

## Project structure

```
src/
├── App.jsx              # main layout, sign debouncing, mute toggle
├── GestureLogic.js       # fingerpose gesture descriptions for supported signs
├── components/
│   └── SignReader.jsx    # webcam capture, MediaPipe Hands pipeline, canvas overlay
└── hooks/
    └── useSpeech.js       # debounced SpeechSynthesis wrapper
```
