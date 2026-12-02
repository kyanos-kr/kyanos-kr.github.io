/**
 * Kyanos Shared Web Audio API Engine (Zero External Assets)
 * 브라우저 내장 AudioContext 기반 무과금·초경량 실시간 사운드 합성 모듈
 */
(function (global) {
    'use strict';

    let ctx = null;
    let masterGain = null;
    let ambientGain = null;
    let ambientNodes = [];
    let enabled = false;

    function ensureContext() {
        if (!ctx) {
            const AC = global.AudioContext || global.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
            masterGain = ctx.createGain();
            masterGain.gain.value = 0.85;
            masterGain.connect(ctx.destination);

            ambientGain = ctx.createGain();
            ambientGain.gain.value = 0.0;
            ambientGain.connect(masterGain);

            startAmbientDrone();
        }
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
        return ctx;
    }

    function startAmbientDrone() {
        if (!ctx || ambientNodes.length > 0) return;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 260;
        filter.connect(ambientGain);

        const freqs = [55, 82.41, 110];
        freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx === 0 ? 'sine' : 'triangle';
            osc.frequency.value = f;
            g.gain.value = idx === 0 ? 0.06 : 0.025;
            osc.connect(g);
            g.connect(filter);
            osc.start();
            ambientNodes.push(osc);
        });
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

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peakGain || 0.08, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    const KyanosAudio = {
        toggle: function () {
            const ac = ensureContext();
            enabled = !enabled;
            if (ac && ambientGain) {
                const now = ac.currentTime;
                ambientGain.gain.cancelScheduledValues(now);
                ambientGain.gain.linearRampToValueAtTime(enabled ? 0.6 : 0.0, now + 0.5);
            }
            if (enabled) {
                this.playModeShift();
            }
            return enabled;
        },
        isEnabled: function () {
            return enabled;
        },
        playClick: function () {
            playTone(740, 0.09, 'sine', 0.06, 420);
        },
        playModeShift: function () {
            playTone(523.25, 0.22, 'sine', 0.06);
            setTimeout(() => playTone(659.25, 0.3, 'triangle', 0.05), 70);
        },
        playShimmer: function () {
            playTone(880, 0.35, 'sine', 0.05, 1046.5);
        }
    };

    global.KyanosAudio = KyanosAudio;
})(window);
