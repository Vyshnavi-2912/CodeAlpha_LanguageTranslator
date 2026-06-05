import axios from 'axios';

const GOOGLE_TRANSLATE_API = 'https://translate.googleapis.com/translate_a/single';

export const translateText = async (text, source, target, aiOptimized = false) => {
    if (!text.trim()) return '';

    try {
        // Optimization simulation: If AI optimized is on, we might want to do some pre-processing or use a different param
        // For the gtx endpoint, we just pass the standard params, but we can simulate "better quality" by handling multi-sentence better
        const params = new URLSearchParams({
            client: 'gtx',
            sl: source === 'auto' ? 'auto' : source,
            tl: target,
            dt: 't',
            q: text,
        });

        const response = await axios.get(`${GOOGLE_TRANSLATE_API}?${params.toString()}`);

        if (response.data && response.data[0]) {
            let translated = response.data[0].map(item => item[0]).join('');

            // Artificial "AI Optimization" polish: ensure punctuation and capitalization
            if (aiOptimized) {
                translated = translated.trim();
                if (!translated.endsWith('.') && !translated.endsWith('!') && !translated.endsWith('?')) {
                    // simple check to avoid adding dots to single words if not appropriate, but good for sentences
                    if (translated.split(' ').length > 2) translated += '.';
                }
            }

            return translated;
        }

        return '';
    } catch (error) {
        console.error('Translation Error:', error);
        throw new Error('Could not connect to translation service. Please try again.');
    }
};

export const speakText = (text, lang) => {
    return new Promise((resolve, reject) => {
        if (!window.speechSynthesis) {
            fallbackSpeak(text, lang).then(resolve).catch(reject);
            return;
        }

        // Cancel existing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Find best voice for lang
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.startsWith(lang)) ||
            voices.find(v => v.lang.includes(lang.split('-')[0]));

        if (voice) {
            utterance.voice = voice;
        }

        utterance.lang = lang;
        utterance.rate = 0.9; // Slightly slower for better clarity

        utterance.onend = () => resolve();
        utterance.onerror = (e) => {
            console.warn('Native speech failed, trying fallback...', e);
            fallbackSpeak(text, lang).then(resolve).catch(reject);
        };

        // If no voices yet, browsers might not have loaded them
        if (voices.length === 0) {
            // Some browsers need a moment to load voices
            window.speechSynthesis.onvoiceschanged = () => {
                const refreshedVoices = window.speechSynthesis.getVoices();
                const refreshedVoice = refreshedVoices.find(v => v.lang.startsWith(lang));
                if (refreshedVoice) utterance.voice = refreshedVoice;
                window.speechSynthesis.speak(utterance);
            };
        } else {
            window.speechSynthesis.speak(utterance);
        }

        // Safety timeout - sometimes onend doesn't fire
        setTimeout(() => resolve(), 5000 + (text.length * 50));
    });
};

const fallbackSpeak = (text, lang) => {
    return new Promise((resolve, reject) => {
        try {
            const googleTtsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${lang}&client=tw-ob`;
            const audio = new Audio(googleTtsUrl);
            audio.onended = () => resolve();
            audio.onerror = (e) => reject(new Error('Audio fallback failed'));
            audio.play().catch(e => {
                console.error('Audio play failed:', e);
                reject(new Error('Audio playback blocked or failed'));
            });
            // Safety timeout
            setTimeout(() => resolve(), 5000 + (text.length * 50));
        } catch (err) {
            reject(err);
        }
    });
};

export const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
};
