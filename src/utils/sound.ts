let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playKeyHit(stepIndex: number, soundEnabled: boolean): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const freq = scale[stepIndex % scale.length];

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.15);
}

export function playKeyMiss(soundEnabled: boolean): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(165, now + 0.12);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.1, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.15);
}

export function playWordComplete(soundEnabled: boolean): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99];
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.07;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.26);
  });
}

export function playSceneComplete(soundEnabled: boolean): void {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.09;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.15, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.38);
  });
}

// Natural Gemini TTS audio cache & playback
const ttsAudioUrlCache = new Map<string, string>();
const ttsPendingFetch = new Map<string, Promise<string | null>>();
let ttsEndpointUnavailable =
  typeof window !== 'undefined' &&
  window.location.hostname.endsWith('.github.io');
let activeAudioElement: HTMLAudioElement | null = null;
let latestSpeechToken = 0;

async function fetchWordTtsUrl(word: string): Promise<string | null> {
  if (ttsEndpointUnavailable) return null;

  const key = word.toLowerCase();
  const cached = ttsAudioUrlCache.get(key);
  if (cached) return cached;

  const pending = ttsPendingFetch.get(key);
  if (pending) return pending;

  const promise = (async () => {
    try {
      const response = await fetch(`/api/tts?word=${encodeURIComponent(key)}`);
      const contentType = response.headers.get('content-type') || '';
      if (response.status === 404 || response.status === 503) {
        ttsEndpointUnavailable = true;
        return null;
      }
      if (!response.ok || !contentType.includes('audio')) return null;
      const blob = await response.blob();
      if (!blob || blob.size === 0) return null;
      const objectUrl = URL.createObjectURL(blob);
      ttsAudioUrlCache.set(key, objectUrl);
      return objectUrl;
    } catch {
      return null;
    } finally {
      ttsPendingFetch.delete(key);
    }
  })();

  ttsPendingFetch.set(key, promise);
  return promise;
}

export function prefetchWords(words: string[]): void {
  if (typeof window === 'undefined' || ttsEndpointUnavailable) return;
  words.forEach((word, index) => {
    window.setTimeout(() => {
      void fetchWordTtsUrl(word);
    }, index * 120);
  });
}

export function prefetchLetters(letters: string[]): void {
  if (typeof window === 'undefined' || ttsEndpointUnavailable) return;
  const unique = Array.from(
    new Set(
      letters
        .map((c) => c.toLowerCase())
        .filter((c) => /^[a-z]$/.test(c))
    )
  );
  unique.forEach((letter, index) => {
    window.setTimeout(() => {
      void fetchWordTtsUrl(letter);
    }, 650 + index * 90);
  });
}

function pickBestBrowserVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('en')
  );
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  const preferredKeywords = [
    'natural',
    'neural',
    'google us english',
    'samantha',
    'ava',
    'jenny',
    'aria',
    'serena',
  ];

  for (const keyword of preferredKeywords) {
    const match = pool.find((v) => v.name.toLowerCase().includes(keyword));
    if (match) return match;
  }
  return pool[0] ?? null;
}

function formatBrowserSpeechText(text: string): string {
  const lower = text.toLowerCase();
  if (lower.length === 1) {
    // Avoid browsers reading "a" as "uh" instead of the letter name "ay"
    return lower === 'a' ? 'ay' : lower.toUpperCase();
  }
  return text;
}

function speakWithBrowserFallback(text: string, rate = 0.88): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(formatBrowserSpeechText(text));
    const preferredVoice = pickBestBrowserVoice();
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    utterance.rate = rate;
    utterance.pitch = 1.04;
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore if browser blocks speech synthesis
  }
}

export function stopSpeech(): void {
  latestSpeechToken += 1;
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.currentTime = 0;
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export async function speakWord(
  word: string,
  speechEnabled: boolean
): Promise<void> {
  if (!speechEnabled) return;
  stopSpeech();

  const token = ++latestSpeechToken;
  const audioUrl = await fetchWordTtsUrl(word);

  // Abort if user moved on or muted while fetching
  if (token !== latestSpeechToken) return;

  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl);
      activeAudioElement = audio;
      await audio.play();
      return;
    } catch {
      // Fall back to browser voice if autoplay is blocked
    }
  }

  speakWithBrowserFallback(word, 0.88);
}

export async function speakLetter(
  letter: string,
  speechEnabled: boolean
): Promise<void> {
  if (!speechEnabled) return;
  const clean = letter.trim().toLowerCase();
  if (!/^[a-z]$/.test(clean)) return;

  stopSpeech();
  const token = ++latestSpeechToken;

  // Use cached Gemini letter audio when already fetched; otherwise speak immediately via fallback
  // so typing feedback stays instantaneous without lag.
  const cachedUrl = ttsAudioUrlCache.get(clean);
  if (cachedUrl) {
    try {
      const audio = new Audio(cachedUrl);
      activeAudioElement = audio;
      await audio.play();
      return;
    } catch {
      // Fall back to browser voice if audio play fails
    }
  }

  if (!ttsEndpointUnavailable) {
    void fetchWordTtsUrl(clean);
  }

  if (token !== latestSpeechToken) return;
  speakWithBrowserFallback(clean, 0.96);
}
