const canvas = document.getElementById('mainCanvas');
const ctx = canvas.getContext('2d');
const audioMgr = new AudioManager();
const viz = new VisualizerEngine(canvas, ctx);

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    viz.initParticles();
}

window.addEventListener('resize', resize);
resize();

UI.init(audioMgr);

function animate() {
    requestAnimationFrame(animate);

    ctx.fillStyle = 'rgba(5, 5, 8, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const freqData = audioMgr.getFrequencyData();
    const timeData = audioMgr.getTimeData();
    const avg = audioMgr.getAverageAmplitude();

    const beatDot = document.getElementById('beatDot');
    if (avg > 180) {
        beatDot.style.opacity = '1';
        beatDot.style.transform = 'scale(1.5)';
    } else {
        beatDot.style.opacity = '0.2';
        beatDot.style.transform = 'scale(1)';
    }

    if (freqData) {
        switch (UI.mode) {
            case 'bars':
                viz.drawBars(freqData, UI.theme, UI.sensitivity);
                break;
            case 'circle':
                viz.drawCircle(freqData, UI.theme, UI.sensitivity);
                break;
            case 'waveform':
                viz.drawWaveform(timeData, UI.theme);
                break;
            case 'particles':
                viz.drawParticles(avg, UI.theme);
                break;
            case 'geometric':
                viz.drawGeometric(freqData, UI.theme, UI.sensitivity);
                break;
        }
    }
}

animate();
