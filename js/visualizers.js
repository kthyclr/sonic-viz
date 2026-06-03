class VisualizerEngine {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.particles = [];
        this.initParticles();
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1
            });
        }
    }

    drawBars(data, color, sensitivity) {
        const barWidth = (this.canvas.width / data.length) * 2.5;
        let x = 0;
        for (let i = 0; i < data.length; i++) {
            const barHeight = data[i] * (sensitivity / 5);
            this.ctx.fillStyle = color;
            this.ctx.fillRect(x, this.canvas.height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
        }
    }

    drawCircle(data, color, sensitivity) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = 100;

        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        for (let i = 0; i < data.length; i++) {
            const angle = (i / data.length) * Math.PI * 2;
            const h = data[i] * (sensitivity / 5);
            const x1 = centerX + Math.cos(angle) * radius;
            const y1 = centerY + Math.sin(angle) * radius;
            const x2 = centerX + Math.cos(angle) * (radius + h);
            const y2 = centerY + Math.sin(angle) * (radius + h);
            this.ctx.beginPath();
            this.ctx.moveTo(x1, y1);
            this.ctx.lineTo(x2, y2);
            this.ctx.stroke();
        }
    }

    drawWaveform(data, color) {
        this.ctx.lineWidth = 3;
        this.ctx.strokeStyle = color;
        this.ctx.beginPath();
        const sliceWidth = this.canvas.width / data.length;
        let x = 0;
        for (let i = 0; i < data.length; i++) {
            const v = data[i] / 128.0;
            const y = (v * this.canvas.height) / 2;
            if (i === 0) this.ctx.moveTo(x, y);
            else this.ctx.lineTo(x, y);
            x += sliceWidth;
        }
        this.ctx.stroke();
    }

    drawParticles(avg, color) {
        this.particles.forEach(p => {
            const scale = (avg / 255) * 5;
            p.x += p.speedX * scale;
            p.y += p.speedY * scale;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.x < 0) p.x = this.canvas.width;
            if (p.y > this.canvas.height) p.y = 0;
            if (p.y < 0) p.y = this.canvas.height;
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size * (1 + scale), 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawGeometric(data, color, sensitivity) {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.ctx.strokeStyle = color;
        for (let i = 0; i < 6; i++) {
            const angleOffset = (Date.now() / 1000);
            const r = (data[i * 10] || 50) * (sensitivity / 3);
            this.ctx.beginPath();
            this.ctx.save();
            this.ctx.translate(centerX, centerY);
            this.ctx.rotate(angleOffset + (i * Math.PI / 3));
            this.ctx.rect(-r / 2, -r / 2, r, r);
            this.ctx.stroke();
            this.ctx.restore();
        }
    }
}
