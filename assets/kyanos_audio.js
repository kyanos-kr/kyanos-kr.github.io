/**
 * Kyanos Shared Web Audio API Engine (Zero External Assets)
 * 맑고 투명한 크리스탈 차임 & 정갈한 UI 피드백 사운드 엔진
 */
(function (global) {
    'use strict';

    let ctx = null;
    let masterGain = null;
    let enabled = false;
    let ambientTimer = null;

    // 맑은 펜타토닉(5음계) 고음역 주파수: C5, D5, E5, G5, A5, C6
    const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

    function ensureContext() {
        if (!ctx) {
            const AC = global.AudioContext || global.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
            masterGain = ctx.createGain();
            masterGain.gain.value = 0.7;
            masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        return ctx;
    }

    function playTone(freq, duration, type, peakGain, endFreq) {
        if (!enabled) return;
        const ac = ensureContext();
        if (!ac) return;

        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const g = ac.createGain();

        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        if (endFreq) {
            osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
        }

        // 부드러운 어택(0.02s)과 자연스러운 감쇠로 잡음/클릭 노이즈 차단
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peakGain || 0.05, now + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + duration + 0.04);
    }

    function startGentleChimes() {
        stopGentleChimes();
        ambientTimer = setInterval(() => {
            if (!enabled) return;
            const note = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
            playTone(note, 1.8, 'sine', 0.028);
        }, 4200);
    }

    function stopGentleChimes() {
        if (ambientTimer) {
            clearInterval(ambientTimer);
            ambientTimer = null;
        }
    }

    const KyanosAudio = {
        toggle: function () {
            ensureContext();
            enabled = !enabled;
            if (enabled) {
                this.playModeShift();
                startGentleChimes();
            } else {
                stopGentleChimes();
            }
            return enabled;
        },
        isEnabled: function () {
            return enabled;
        },
        playClick: function () {
            playTone(783.99, 0.14, 'sine', 0.045, 587.33);
        },
        playModeShift: function () {
            playTone(523.25, 0.45, 'sine', 0.045);
            setTimeout(() => playTone(659.25, 0.55, 'sine', 0.04), 90);
            setTimeout(() => playTone(783.99, 0.7, 'sine', 0.035), 180);
        },
        playShimmer: function () {
            playTone(880.0, 0.6, 'sine', 0.04, 1046.5);
        }
    };

    global.KyanosAudio = KyanosAudio;
})(window);
