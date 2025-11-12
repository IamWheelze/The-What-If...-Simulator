// Life Soundtrack App - Main Application Logic

class LifeSoundtrackApp {
    constructor() {
        this.audioContext = null;
        this.currentSource = null;
        this.initializeElements();
        this.initializeEventListeners();
        this.setupVisualizer();
    }

    initializeElements() {
        this.situationInput = document.getElementById('situation');
        this.playButton = document.getElementById('playButton');
        this.resultSection = document.getElementById('resultSection');
        this.moodTitle = document.getElementById('moodTitle');
        this.moodDescription = document.getElementById('moodDescription');
        this.trackTitle = document.getElementById('trackTitle');
        this.trackDescription = document.getElementById('trackDescription');
        this.audioPlayer = document.getElementById('audioPlayer');
        this.tryAgainButton = document.getElementById('tryAgainButton');
        this.visualizer = document.getElementById('visualizer');
    }

    initializeEventListeners() {
        this.playButton.addEventListener('click', () => this.handlePlaySoundtrack());
        this.tryAgainButton.addEventListener('click', () => this.handleTryAgain());

        this.situationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handlePlaySoundtrack();
            }
        });

        // Example buttons
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.situationInput.value = e.target.dataset.situation;
                this.handlePlaySoundtrack();
            });
        });
    }

    setupVisualizer() {
        this.canvas = this.visualizer;
        this.canvasCtx = this.canvas.getContext('2d');
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }

    handlePlaySoundtrack() {
        const situation = this.situationInput.value.trim();

        if (!situation) {
            alert('Please describe your current situation!');
            return;
        }

        const analysis = this.analyzeSituation(situation);
        this.displaySoundtrack(analysis);
        this.generateAudio(analysis);
    }

    handleTryAgain() {
        this.resultSection.classList.add('hidden');
        this.situationInput.value = '';
        this.situationInput.focus();
        if (this.currentSource) {
            this.currentSource.stop();
        }
    }

    analyzeSituation(situation) {
        const text = situation.toLowerCase();

        // Define mood categories with keywords and responses
        const moodPatterns = [
            {
                type: 'triumphant',
                keywords: ['promotion', 'won', 'victory', 'achievement', 'success', 'finished', 'completed', 'graduated', 'award', 'celebration'],
                title: '🏆 Triumphant Victory',
                description: 'This moment calls for epic, soaring strings and triumphant horns. You\'ve earned this!',
                trackTitle: 'Rise of the Champion',
                trackDescription: 'Orchestral suite in D Major - Full of glory and achievement',
                tempo: 'allegro',
                mood: 'major'
            },
            {
                type: 'dramatic-comedy',
                keywords: ['puddle', 'spilled', 'dropped', 'fell', 'tripped', 'awkward', 'embarrassing', 'oops', 'accident'],
                title: '😅 Comedic Tragedy',
                description: 'Dramatic strings meet comedic timing - turning your mishap into a cinematic moment of beautiful disaster.',
                trackTitle: 'The Puddle Incident',
                trackDescription: 'Dramatic orchestral comedy - When life gives you puddles, play dramatic strings',
                tempo: 'moderato',
                mood: 'minor-comedy'
            },
            {
                type: 'suspenseful',
                keywords: ['meeting', 'presentation', 'interview', 'waiting', 'about to', 'nervous', 'anxious', 'exam', 'test'],
                title: '🎬 Intense Suspense',
                description: 'Building tension with mysterious undertones. The stakes have never been higher. Time to face your moment.',
                trackTitle: 'The Threshold',
                trackDescription: 'Suspenseful build with subtle percussion - Every step echoes with importance',
                tempo: 'adagio',
                mood: 'tension'
            },
            {
                type: 'panic',
                keywords: ['late', 'running', 'hurry', 'forgot', 'emergency', 'rush', 'deadline', 'wrong person', 'sent'],
                title: '⚡ Frantic Chase',
                description: 'Fast-paced, urgent strings and percussion. Time is ticking! This is your action sequence!',
                trackTitle: 'Race Against Time',
                trackDescription: 'Rapid tempo escalation - When seconds count and chaos reigns',
                tempo: 'presto',
                mood: 'frantic'
            },
            {
                type: 'mysterious',
                keywords: ['strange', 'weird', 'mysterious', 'unexpected', 'surprise', 'discovered', 'found', 'notice'],
                title: '🔍 Mysterious Discovery',
                description: 'Ethereal and curious tones that make the ordinary feel extraordinary. What lies ahead?',
                trackTitle: 'The Unknown Path',
                trackDescription: 'Ambient mystery with gentle revelation - Every discovery deserves wonder',
                tempo: 'andante',
                mood: 'mysterious'
            },
            {
                type: 'epic',
                keywords: ['starting', 'beginning', 'journey', 'adventure', 'new', 'first day', 'moving', 'decision'],
                title: '⚔️ Epic Beginning',
                description: 'Grand, sweeping melodies for life\'s great adventures. Your hero\'s journey begins now!',
                trackTitle: 'Dawn of a New Chapter',
                trackDescription: 'Epic orchestral anthem - When ordinary moments become legendary',
                tempo: 'maestoso',
                mood: 'epic'
            },
            {
                type: 'melancholic',
                keywords: ['sad', 'goodbye', 'miss', 'lost', 'ending', 'farewell', 'disappointed', 'rejected', 'failed'],
                title: '🌧️ Bittersweet Moment',
                description: 'Poignant strings and gentle piano. Even in sadness, there\'s beauty worth scoring.',
                trackTitle: 'Echoes of Yesterday',
                trackDescription: 'Melancholic reflection in minor key - Beautiful sorrow, cinematic depth',
                tempo: 'largo',
                mood: 'minor'
            },
            {
                type: 'romantic',
                keywords: ['date', 'love', 'kiss', 'romantic', 'proposal', 'wedding', 'crush', 'heart', 'beautiful'],
                title: '💕 Romantic Swell',
                description: 'Sweeping romantic melodies that make your heart soar. This is your rom-com moment!',
                trackTitle: 'Love in Motion',
                trackDescription: 'Romantic orchestral waltz - When hearts align with destiny',
                tempo: 'moderato',
                mood: 'romantic'
            }
        ];

        // Find matching mood
        for (let pattern of moodPatterns) {
            for (let keyword of pattern.keywords) {
                if (text.includes(keyword)) {
                    return { ...pattern, originalSituation: situation };
                }
            }
        }

        // Default mood for unrecognized situations
        return {
            type: 'cinematic-default',
            title: '🎭 Life\'s Drama',
            description: 'Every moment is worth celebrating with cinematic grandeur. Here\'s your personal soundtrack!',
            trackTitle: 'The Everyday Epic',
            trackDescription: 'Universal life theme - Making the mundane magnificent',
            tempo: 'moderato',
            mood: 'balanced',
            originalSituation: situation
        };
    }

    displaySoundtrack(analysis) {
        this.moodTitle.textContent = analysis.title;
        this.moodDescription.textContent = analysis.description;
        this.trackTitle.textContent = analysis.trackTitle;
        this.trackDescription.textContent = analysis.trackDescription;

        this.resultSection.classList.remove('hidden');
        this.resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    generateAudio(analysis) {
        // Initialize Web Audio API
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }

        // Stop any currently playing audio
        if (this.currentSource) {
            this.currentSource.stop();
        }

        // Generate appropriate soundtrack based on mood
        this.createSoundscape(analysis);
        this.animateVisualizer(analysis);
    }

    createSoundscape(analysis) {
        const ctx = this.audioContext;
        const duration = 8; // 8 seconds of generated music

        // Create a buffer for our soundtrack
        const sampleRate = ctx.sampleRate;
        const buffer = ctx.createBuffer(2, sampleRate * duration, sampleRate);

        // Get frequency pattern based on mood
        const pattern = this.getMelodyPattern(analysis.mood, analysis.tempo);

        // Fill the buffer with generated audio
        for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
            const channelData = buffer.getChannelData(channel);

            for (let i = 0; i < channelData.length; i++) {
                const time = i / sampleRate;
                let sample = 0;

                // Generate melody with multiple harmonics
                pattern.notes.forEach((note, index) => {
                    const frequency = note.freq;
                    const startTime = note.start;
                    const endTime = note.end;

                    if (time >= startTime && time < endTime) {
                        const envelope = this.getEnvelope(time, startTime, endTime);

                        // Fundamental frequency
                        sample += Math.sin(2 * Math.PI * frequency * time) * envelope * 0.3;

                        // Add harmonics for richness
                        sample += Math.sin(2 * Math.PI * frequency * 2 * time) * envelope * 0.15;
                        sample += Math.sin(2 * Math.PI * frequency * 3 * time) * envelope * 0.08;
                    }
                });

                // Add some reverb-like effect
                if (i > 1000) {
                    sample += channelData[i - 1000] * 0.1;
                }

                channelData[i] = sample * 0.3; // Master volume
            }
        }

        // Create and play the source
        this.currentSource = ctx.createBufferSource();
        this.currentSource.buffer = buffer;
        this.currentSource.loop = true;
        this.currentSource.connect(ctx.destination);
        this.currentSource.start();

        // Setup audio element for UI (muted, just for controls visualization)
        this.audioPlayer.style.display = 'none'; // Hide default controls since we're using Web Audio API
    }

    getMelodyPattern(mood, tempo) {
        // Musical patterns based on mood
        const baseFrequencies = {
            'major': [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25], // C Major scale
            'minor': [261.63, 293.66, 311.13, 349.23, 392.00, 415.30, 466.16, 523.25], // C Minor scale
            'minor-comedy': [261.63, 293.66, 311.13, 349.23, 392.00, 415.30, 466.16, 392.00],
            'tension': [261.63, 277.18, 293.66, 311.13, 329.63, 349.23, 369.99, 392.00], // Chromatic
            'frantic': [349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46],
            'mysterious': [246.94, 261.63, 293.66, 329.63, 369.99, 415.30, 466.16, 493.88],
            'epic': [196.00, 220.00, 246.94, 261.63, 293.66, 329.63, 369.99, 392.00],
            'romantic': [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
            'balanced': [261.63, 293.66, 329.63, 392.00, 440.00, 523.25]
        };

        const scale = baseFrequencies[mood] || baseFrequencies['balanced'];
        const notes = [];

        // Generate note sequence based on tempo
        const noteLength = tempo === 'presto' ? 0.3 :
                          tempo === 'allegro' ? 0.5 :
                          tempo === 'moderato' ? 0.7 :
                          tempo === 'andante' ? 0.9 :
                          tempo === 'adagio' ? 1.2 :
                          tempo === 'largo' ? 1.5 :
                          tempo === 'maestoso' ? 1.0 : 0.7;

        let currentTime = 0;
        const totalDuration = 8;

        // Create a melodic pattern
        while (currentTime < totalDuration) {
            const noteIndex = Math.floor(Math.random() * scale.length);
            const freq = scale[noteIndex];

            notes.push({
                freq: freq,
                start: currentTime,
                end: currentTime + noteLength
            });

            currentTime += noteLength * 1.2; // Small gap between notes
        }

        return { notes };
    }

    getEnvelope(time, startTime, endTime) {
        // ADSR envelope for more natural sound
        const noteTime = time - startTime;
        const noteDuration = endTime - startTime;
        const attackTime = noteDuration * 0.1;
        const decayTime = noteDuration * 0.2;
        const releaseTime = noteDuration * 0.2;

        if (noteTime < attackTime) {
            // Attack
            return noteTime / attackTime;
        } else if (noteTime < attackTime + decayTime) {
            // Decay
            return 1.0 - (noteTime - attackTime) / decayTime * 0.3;
        } else if (noteTime < noteDuration - releaseTime) {
            // Sustain
            return 0.7;
        } else {
            // Release
            return 0.7 * (1.0 - (noteTime - (noteDuration - releaseTime)) / releaseTime);
        }
    }

    animateVisualizer(analysis) {
        const canvas = this.canvas;
        const ctx = this.canvasCtx;

        let hue = 0;
        const animate = () => {
            // Clear canvas
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw animated waveforms
            const time = Date.now() / 1000;

            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.strokeStyle = `hsl(${(hue + i * 40) % 360}, 70%, 60%)`;
                ctx.lineWidth = 2;

                for (let x = 0; x < canvas.width; x++) {
                    const y = canvas.height / 2 +
                             Math.sin(x / 20 + time * (i + 1)) * 20 * (i + 1) +
                             Math.sin(x / 30 - time * (i + 0.5)) * 10;

                    if (x === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }

                ctx.stroke();
            }

            hue = (hue + 1) % 360;

            if (!this.resultSection.classList.contains('hidden')) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LifeSoundtrackApp();
});
