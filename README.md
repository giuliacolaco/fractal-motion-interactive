# Interactive Audiovisual System

An interactive system that uses real-time hand gestures to manipulate generative fractal visuals and audio.

## Features
- **Fractal Visuals**: A recursive tree structure that pulses with the music.
- **Hand Tracking**: Uses MediaPipe to track hand position and openness.
- **Audio Reactivity**: Visuals respond to bass, mid, and treble frequencies.
- **Interaction**:
    - **Hand Y (Vertical)**: Controls the LowPass Filter frequency of the audio.
    - **Hand X (Horizontal)**: Controls the rotation of the fractal.
    - **Hand Openness**: Controls the branching angle of the fractal.

## Setup & Running

1. **Prerequisites**: You need a local web server because of browser security restrictions (CORS) regarding camera and file access.
    - If you have VS Code, install the **Live Server** extension.
    - Or using Python: `python3 -m http.server 8000`

2. **Running**:
    - Open the folder `interactive_audiovisual` in your terminal or editor.
    - Start the local server.
    - Navigate to `http://localhost:8000` (or the port provided).
    - **Allow Camera Access** when prompted by the browser.

3. **Usage**:
    - Click **"Choose File"** to select an audio file (mp3/wav) from your computer.
    - Click **"Play Audio"**.
    - Show your hand to the camera to interact!

## File Structure
- `index.html`: Main entry point.
- `style.css`: Styles.
- `js/`:
    - `sketch.js`: Main loop.
    - `AudioManager.js`: Audio processing.
    - `VisionManager.js`: Hand tracking.
    - `FractalRenderer.js`: Visuals.
