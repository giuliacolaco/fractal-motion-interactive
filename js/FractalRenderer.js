class FractalRenderer {
    constructor() {
        this.angle = 0;
    }

    render(data, audioData) {
        // data: { handX, handY, openness, hasHand }
        // audioData: { spectrum, waveform, energy }

        push();
        translate(width / 2, height / 2);

        // Visual mapping
        // HandX -> Rotation speed or Base color
        // HandY -> Scale or Depth (limited)
        // Openness -> Complexity / Branch angle
        // Audio Bass -> Size pulse
        // Audio Treble -> Color offset

        let scaleFactor = map(audioData.energy.bass, 0, 255, 0.8, 1.2);

        let rot = map(data.handX, 0, 1, -PI, PI);
        rotate(rot + frameCount * 0.005);
        scale(scaleFactor);

        // Fractal Tree Recursive
        let len = 150;
        let branchAngle = map(data.openness, 0, 1, PI / 12, PI / 2);

        if (!data.hasHand) {
            branchAngle = PI / 6 + sin(frameCount * 0.01) * 0.1;
        }

        stroke(255);
        strokeWeight(2);

        // Color based on Audio High Mids
        let r = map(audioData.energy.mid, 0, 255, 100, 255);
        let g = map(data.handY, 0, 1, 100, 200);
        let b = 255;
        stroke(r, g, b, 200);

        this.branch(len, branchAngle, 5); // Limit depth for performance

        pop();

        // Overlay Waveform
        this.renderWaveform(audioData.waveform);
    }

    branch(len, angle, depth) {
        line(0, 0, 0, -len);
        translate(0, -len);
        if (depth > 0) {
            push();
            rotate(angle);
            this.branch(len * 0.67, angle, depth - 1);
            pop();
            push();
            rotate(-angle);
            this.branch(len * 0.67, angle, depth - 1);
            pop();
        }
    }

    renderWaveform(waveform) {
        noFill();
        stroke(100, 200, 255, 150);
        strokeWeight(2);
        beginShape();
        for (let i = 0; i < waveform.length; i += 10) {
            let x = map(i, 0, waveform.length, 0, width);
            let y = map(waveform[i], -1, 1, height, 0);
            vertex(x, y);
        }
        endShape();
    }
}
