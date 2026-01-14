let audioManager;
let visionManager;
let fractalRenderer;
let isStarted = false;

function setup() {
    createCanvas(windowWidth, windowHeight);

    visionManager = new VisionManager();
    visionManager.init();

    audioManager = new AudioManager();
    fractalRenderer = new FractalRenderer();

    // UI Setup
    document.getElementById('audioInput').addEventListener('change', handleFileSelect, false);
    document.getElementById('playBtn').addEventListener('click', togglePlay);
}

function draw() {
    background(0, 20); // Trail effect

    // 1. Process Hand Data
    let handData = visionManager.getData();

    // 2. Process Audio
    let audioData = audioManager.update();

    // 3. Map Data to Audio Parameters
    if (handData.hasHand) {
        // Y -> Filter Frequency (Low to High)
        let freq = map(handData.handY, 1, 0, 50, 5000); // 1 is bottom, 0 is top
        audioManager.setFilterFreq(freq);

        // X -> Playback Rate (Optional, maybe subtle)
        // audioManager.setRate(map(handData.handX, 0, 1, 0.9, 1.1));
    }

    // 4. Render Visuals
    fractalRenderer.render(handData, audioData);

    // Debug info
    if (!isStarted) {
        fill(255);
        textAlign(CENTER);
        text("Select an audio file to start. Allow camera access.", width / 2, height / 2 + 100);
    }
}

function handleFileSelect(evt) {
    let file = evt.target.files[0];
    if (file) {
        audioManager.loadAudio(file, () => {
            isStarted = true;
            document.getElementById('loading').style.display = 'none';
        });
    }
}

function togglePlay() {
    audioManager.togglePlay();
    getAudioContext().resume();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
