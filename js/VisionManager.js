class VisionManager {
    constructor() {
        this.hands = null;
        this.camera = null;
        this.results = null;
        this.videoElement = null;

        // Data container with smoothed values
        this.data = {
            handX: 0.5,
            handY: 0.5,
            openness: 0,
            hasHand: false
        };

        // Smoothing factor (0 = no smoothing, 1 = no update)
        this.alpha = 0.2;
    }

    init() {
        this.videoElement = createCapture(VIDEO);
        this.videoElement.size(320, 240);
        this.videoElement.hide(); // Hide the DOM element, we process it

        this.hands = new Hands({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
            }
        });

        this.hands.setOptions({
            maxNumHands: 1,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        this.hands.onResults(this.onResults.bind(this));

        this.camera = new Camera(this.videoElement.elt, {
            onFrame: async () => {
                await this.hands.send({ image: this.videoElement.elt });
            },
            width: 320,
            height: 240
        });

        this.camera.start();
    }

    onResults(results) {
        // results.multiHandLandmarks
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            let landmarks = results.multiHandLandmarks[0];

            // Calculate metrics
            // Index 0: Wrist, 9: Middle Finger MCP
            // Simple Position: Use Wrist or Palm center. Let's use Wrist (0)
            let rawX = landmarks[0].x; // 0-1 (inverted in mirror mode usually, depends)
            let rawY = landmarks[0].y; // 0-1

            // Openness: Distance between Thumb Tip (4) and Index Tip (8)? 
            // Better: Average distance of tips (4,8,12,16,20) from Wrist (0)
            let tips = [4, 8, 12, 16, 20];
            let totalDist = 0;
            for (let i of tips) {
                let d = dist(landmarks[0].x, landmarks[0].y, landmarks[i].x, landmarks[i].y);
                totalDist += d;
            }
            let avgDist = totalDist / 5;
            // Normalize openness rough est: closed ~0.1, open ~0.4
            let rawOpenness = map(avgDist, 0.1, 0.5, 0, 1, true);

            // Smooth updates
            this.data.handX = lerp(this.data.handX, 1 - rawX, this.alpha); // 1-rawX for mirror effect
            this.data.handY = lerp(this.data.handY, rawY, this.alpha);
            this.data.openness = lerp(this.data.openness, rawOpenness, this.alpha);
            this.data.hasHand = true;
        } else {
            this.data.hasHand = false;
        }
    }

    getData() {
        return this.data;
    }
}
