class AudioManager {
    constructor() {
        this.song = null;
        this.fft = new p5.FFT();
        this.amplitude = new p5.Amplitude();
        this.filter = new p5.LowPass();
        this.isLoaded = false;
    }

    loadAudio(file, callback) {
        if (this.song) {
            this.song.stop();
        }

        // Handle both File object (from input) and path string
        this.song = loadSound(file, () => {
            console.log("Audio Loaded");
            this.song.disconnect(); // Disconnect from master to route through filter
            this.song.connect(this.filter);
            this.isLoaded = true;
            if (callback) callback();
        });
    }

    togglePlay() {
        if (!this.isLoaded) return;
        if (this.song.isPlaying()) {
            this.song.pause();
        } else {
            this.song.loop();
        }
    }

    update() {
        // Return analysis data
        let spectrum = this.fft.analyze();
        let waveform = this.fft.waveform();
        let energy = {
            bass: this.fft.getEnergy("bass"),
            mid: this.fft.getEnergy("mid"),
            treble: this.fft.getEnergy("treble")
        };
        return { spectrum, waveform, energy };
    }

    // Effect controls
    setVolume(vol) {
        if (this.song) this.song.setVolume(vol);
    }

    setFilterFreq(freq) {
        // freq between 10 and 22050
        this.filter.freq(freq);
    }

    setRate(rate) {
        if (this.song) this.song.rate(rate);
    }
}
