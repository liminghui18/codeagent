// 音乐播放器控制逻辑
class MusicPlayer {
    constructor() {
        this.isPlaying = false;
        this.currentTime = 84; // 1:24 in seconds
        this.totalTime = 272; // 4:32 in seconds
        this.volume = 0.7;

        this.initElements();
        this.bindEvents();
        this.updateProgress();
    }

    initElements() {
        this.vinyl = document.querySelector('.vinyl');
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.playIcon = document.querySelector('.play-icon');
        this.pauseIcon = document.querySelector('.pause-icon');
        this.progressBar = document.querySelector('.progress-bar');
        this.progressFill = document.querySelector('.progress-fill');
        this.timeCurrent = document.querySelector('.time-current');
        this.timeTotal = document.querySelector('.time-total');
        this.volumeBar = document.querySelector('.volume-bar');
        this.volumeFill = document.querySelector('.volume-fill');
        this.lyricLines = document.querySelectorAll('.lyric-line');
    }

    bindEvents() {
        // 播放/暂停按钮
        this.playBtn.addEventListener('click', () => this.togglePlay());

        // 上一曲/下一曲按钮
        this.prevBtn.addEventListener('click', () => this.prevTrack());
        this.nextBtn.addEventListener('click', () => this.nextTrack());

        // 进度条点击
        this.progressBar.addEventListener('click', (e) => this.seekTo(e));

        // 音量控制
        this.volumeBar.addEventListener('click', (e) => this.setVolume(e));

        // 键盘控制
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    togglePlay() {
        this.isPlaying = !this.isPlaying;

        if (this.isPlaying) {
            this.vinyl.classList.add('playing');
            this.playIcon.style.display = 'none';
            this.pauseIcon.style.display = 'block';
            this.startProgressSimulation();
        } else {
            this.vinyl.classList.remove('playing');
            this.playIcon.style.display = 'block';
            this.pauseIcon.style.display = 'none';
            this.stopProgressSimulation();
        }
    }

    prevTrack() {
        // 模拟上一曲
        this.currentTime = 0;
        this.updateProgress();
        this.showNotification('上一曲');
    }

    nextTrack() {
        // 模拟下一曲
        this.currentTime = 0;
        this.updateProgress();
        this.showNotification('下一曲');
    }

    seekTo(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.currentTime = percent * this.totalTime;
        this.updateProgress();
    }

    setVolume(e) {
        const rect = this.volumeBar.getBoundingClientRect();
        this.volume = (e.clientX - rect.left) / rect.width;
        this.volumeFill.style.width = `${this.volume * 100}%`;
    }

    updateProgress() {
        const percent = (this.currentTime / this.totalTime) * 100;
        this.progressFill.style.width = `${percent}%`;
        this.timeCurrent.textContent = this.formatTime(this.currentTime);
        this.timeTotal.textContent = this.formatTime(this.totalTime);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    startProgressSimulation() {
        this.progressInterval = setInterval(() => {
            if (this.currentTime < this.totalTime) {
                this.currentTime += 1;
                this.updateProgress();
                this.updateLyrics();
            } else {
                this.nextTrack();
            }
        }, 1000);
    }

    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
    }

    updateLyrics() {
        // 简单的歌词滚动模拟
        const activeIndex = Math.floor((this.currentTime / this.totalTime) * this.lyricLines.length);
        
        this.lyricLines.forEach((line, index) => {
            line.classList.remove('active');
            if (index === activeIndex) {
                line.classList.add('active');
            }
        });

        // 滚动歌词容器
        const lyricsContent = document.querySelector('.lyrics-content');
        const activeLine = document.querySelector('.lyric-line.active');
        if (activeLine) {
            const containerHeight = document.querySelector('.lyrics-container').offsetHeight;
            const lineTop = activeLine.offsetTop;
            const lineHeight = activeLine.offsetHeight;
            const scrollPosition = lineTop - (containerHeight / 2) + (lineHeight / 2);
            lyricsContent.style.transform = `translateY(-${scrollPosition}px)`;
        }
    }

    handleKeyboard(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                this.currentTime = Math.max(0, this.currentTime - 10);
                this.updateProgress();
                break;
            case 'ArrowRight':
                this.currentTime = Math.min(this.totalTime, this.currentTime + 10);
                this.updateProgress();
                break;
            case 'ArrowUp':
                this.volume = Math.min(1, this.volume + 0.1);
                this.volumeFill.style.width = `${this.volume * 100}%`;
                break;
            case 'ArrowDown':
                this.volume = Math.max(0, this.volume - 0.1);
                this.volumeFill.style.width = `${this.volume * 100}%`;
                break;
        }
    }

    showNotification(message) {
        // 简单的通知提示
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(102, 126, 234, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-size: 14px;
            z-index: 1000;
            animation: fadeInOut 2s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
        20% { opacity: 1; transform: translateX(-50%) translateY(0); }
        80% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);

// 初始化播放器
document.addEventListener('DOMContentLoaded', () => {
    new MusicPlayer();
});
