# SONIC-VIZ 🎵

A production-ready Music Visualizer built with Vanilla JavaScript and the Web Audio API. No dependencies, no build tools — just open `index.html` in a browser.

## Features

- **5 Visualization Modes**: Frequency Bars, Radial Pulse, Oscilloscope Wave, Cosmic Particles, Fractal Geometry
- **Audio Sources**: Microphone input or upload any audio file (MP3, WAV, OGG, etc.)
- **4 Color Themes**: Neon, Sunset, Emerald, Gold
- **Beat Detection**: Pulse indicator reacts to bass hits
- **Adjustable Sensitivity**: Fine-tune the visual response

## Getting Started

1. Clone or download the repo
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. Click **INITIALIZE ENGINE**
4. Choose **Microphone** or **Upload File**
5. Enjoy the show 🎉

> **Note:** Microphone access requires HTTPS or localhost in most browsers.

## Project Structure

```
sonic-viz/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── audio-manager.js   # Web Audio API (FFT, mic, file)
    ├── visualizers.js     # Canvas drawing algorithms
    ├── ui-controller.js   # Event listeners & UI state
    └── main.js            # App entry point & animation loop
```

## License

MIT — free to use, modify, and distribute.
