export class AmbientAudio {
    constructor(button) {
        this.button = button;
        this.context = null;
        this.masterGain = null;
        this.filter = null;
        this.compressor = null;
        this.chordTimer = null;
        this.activeVoices = [];
        this.isPlaying = false;
        this.chordIndex = 0;
        this.chords = [
            [261.63, 329.63, 392.00, 493.88],
            [220.00, 261.63, 329.63, 392.00],
            [174.61, 220.00, 261.63, 329.63],
            [196.00, 246.94, 293.66, 392.00]
        ];
    }

    async init() {
        if (this.context) {
            if (this.context.state === 'suspended') {
                await this.context.resume();
            }
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) {
            this.button.disabled = true;
            this.button.title = 'Web Audio tidak didukung browser';
            return;
        }

        this.context = new AudioContext();
        this.masterGain = this.context.createGain();
        this.filter = this.context.createBiquadFilter();
        this.compressor = this.context.createDynamicsCompressor();

        this.masterGain.gain.setValueAtTime(0.0001, this.context.currentTime);
        this.filter.type = 'lowpass';
        this.filter.frequency.setValueAtTime(950, this.context.currentTime);
        this.filter.Q.setValueAtTime(0.7, this.context.currentTime);
        this.compressor.threshold.setValueAtTime(-24, this.context.currentTime);
        this.compressor.knee.setValueAtTime(20, this.context.currentTime);
        this.compressor.ratio.setValueAtTime(3, this.context.currentTime);
        this.compressor.attack.setValueAtTime(0.02, this.context.currentTime);
        this.compressor.release.setValueAtTime(0.8, this.context.currentTime);

        this.masterGain.connect(this.filter);
        this.filter.connect(this.compressor);
        this.compressor.connect(this.context.destination);
    }

    createChord(frequencies) {
        if (!this.context || !this.masterGain) {
            return;
        }

        const now = this.context.currentTime;
        const voices = [];

        frequencies.forEach(function (frequency, index) {
            const oscillator = this.context.createOscillator();
            const voiceGain = this.context.createGain();

            oscillator.type = index % 2 === 0 ? 'sine' : 'triangle';
            oscillator.frequency.setValueAtTime(frequency, now);
            oscillator.detune.setValueAtTime(index % 2 === 0 ? -3 : 3, now);

            voiceGain.gain.setValueAtTime(0.0001, now);
            voiceGain.gain.linearRampToValueAtTime(0.008, now + 2.8);
            voiceGain.gain.setValueAtTime(0.008, now + 7);

            oscillator.connect(voiceGain);
            voiceGain.connect(this.masterGain);
            oscillator.start(now);

            voices.push({ oscillator, gain: voiceGain });
        }, this);

        return voices;
    }

    fadeOutVoices(voices, delay) {
        if (!this.context || !voices) {
            return;
        }

        const now = this.context.currentTime;
        voices.forEach(function (voice) {
            voice.gain.gain.cancelScheduledValues(now);
            voice.gain.gain.setValueAtTime(
                Math.max(voice.gain.gain.value, 0.0001),
                now
            );
            voice.gain.gain.linearRampToValueAtTime(0.0001, now + 3);
            voice.oscillator.stop(now + 3.2 + (delay || 0));
        });
    }

    startChordProgression() {
        const oldVoices = this.activeVoices;
        this.fadeOutVoices(oldVoices, 0);

        this.activeVoices = this.createChord(this.chords[this.chordIndex]);
        this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }

    async play() {
        await this.init();
        if (!this.context) {
            return;
        }

        if (this.context.state === 'suspended') {
            await this.context.resume();
        }

        this.isPlaying = true;
        const now = this.context.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(
            Math.max(this.masterGain.gain.value, 0.0001),
            now
        );
        this.masterGain.gain.linearRampToValueAtTime(0.035, now + 2.5);

        this.startChordProgression();
        this.chordTimer = window.setInterval(
            this.startChordProgression.bind(this),
            8000
        );
        this.updateButton(true);
    }

    async pause() {
        if (!this.context) {
            this.isPlaying = false;
            this.updateButton(false);
            return;
        }

        this.isPlaying = false;
        if (this.chordTimer) {
            window.clearInterval(this.chordTimer);
            this.chordTimer = null;
        }

        const now = this.context.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(
            Math.max(this.masterGain.gain.value, 0.0001),
            now
        );
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 1.4);
        this.fadeOutVoices(this.activeVoices, 0);
        this.activeVoices = [];
        this.updateButton(false);

        window.setTimeout(() => {
            if (!this.isPlaying && this.context && this.context.state === 'running') {
                this.context.suspend();
            }
        }, 1500);
    }

    async toggle() {
        if (this.isPlaying) {
            await this.pause();
        } else {
            await this.play();
        }
    }

    updateButton(isPlaying) {
        const icon = this.button.querySelector('.ambient-audio-icon');
        this.button.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
        this.button.setAttribute(
            'aria-label',
            isPlaying ? 'Hentikan musik latar' : 'Putar musik latar'
        );
        this.button.title = isPlaying ? 'Hentikan musik latar' : 'Putar musik latar';
        if (icon) {
            icon.className = 'ambient-audio-icon fa-solid ' +
                (isPlaying ? 'fa-volume-high' : 'fa-volume-xmark');
        }
    }
}
