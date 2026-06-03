const UI = {
    mode: 'bars',
    sensitivity: 5,
    theme: '#00f2ff',

    init(audioMgr) {
        document.getElementById('micBtn').addEventListener('click', async () => {
            const success = await audioMgr.getMicrophone();
            if (success) {
                this.hideWelcome();
                this.setSourceInfo("Microphone Active");
                document.getElementById('playbackContainer').style.display = 'none';
            }
        });

        document.getElementById('fileInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const url = URL.createObjectURL(file);
                const player = document.getElementById('audioPlayer');
                player.src = url;
                audioMgr.loadFile(player);
                this.hideWelcome();
                this.setSourceInfo(`File: ${file.name}`);
                document.getElementById('playbackContainer').style.display = 'flex';
            }
        });

        document.getElementById('modeSelect').addEventListener('change', (e) => this.mode = e.target.value);
        document.getElementById('sensitivity').addEventListener('input', (e) => this.sensitivity = e.target.value);

        document.querySelectorAll('.dot').forEach(dot => {
            dot.addEventListener('click', () => {
                document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                const theme = dot.dataset.theme;
                const colors = { neon: '#00f2ff', sunset: '#ff0055', emerald: '#00ff88', gold: '#ffcc00' };
                this.theme = colors[theme];
                document.documentElement.style.setProperty('--primary', this.theme);
            });
        });

        document.getElementById('playPauseBtn').addEventListener('click', (e) => {
            const player = document.getElementById('audioPlayer');
            if (player.paused) {
                player.play();
                e.target.innerText = "Pause";
            } else {
                player.pause();
                e.target.innerText = "Play";
            }
        });

        document.getElementById('resetBtn').addEventListener('click', () => {
            const player = document.getElementById('audioPlayer');
            player.pause();
            player.currentTime = 0;
            document.getElementById('playPauseBtn').innerText = "Play";
        });

        document.getElementById('initBtn').addEventListener('click', () => {
            audioMgr.init();
            this.hideWelcome();
        });
    },

    hideWelcome() {
        document.getElementById('welcomeScreen').style.display = 'none';
    },

    setSourceInfo(text) {
        document.getElementById('fileInfo').innerText = text;
    }
};
