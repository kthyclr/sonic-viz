class AudioManager {
    constructor() {
        this.ctx = null;
        this.analyser = null;
        this.source = null;
        this.microphone = null;
        this.isInitialized = false;
        this.fftSize = 256;
    }

    init() {
        if (this.isInitialized) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = this.fftSize;
        this.analyser.smoothingTimeConstant = 0.8;
        this.isInitialized = true;
    }

    async getMicrophone() {
        if (!this.isInitialized) this.init();
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (this.source) this.source.disconnect();
            this.microphone = this.ctx.createMediaStreamSource(stream);
            this.microphone.connect(this.analyser);
            return true;
        } catch (err) {
            console.error("Mic access denied", err);
            return false;
        }
    }

    loadFile(audioElement) {
        if (!this.isInitialized) this.init();
        if (this.source) this.source.disconnect();
        this.source = this.ctx.createMediaElementSource(audioElement);
        this.source.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
    }

    getFrequencyData() {
        if (!this.analyser) return null;
        const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(dataArray);
        return dataArray;
    }

    getTimeData() {
        if (!this.analyser) return null;
        const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteTimeDomainData(dataArray);
        return dataArray;
    }

    getAverageAmplitude() {
        const data = this.getFrequencyData();
        if (!data) return 0;
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        return sum / data.length;
    }
}
