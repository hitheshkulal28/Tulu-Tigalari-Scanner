import { SampleManuscript, ScanResponse, ScannedWord } from '../types/scanner';

export const SAMPLE_MANUSCRIPTS: SampleManuscript[] = [
  {
    id: 'palm-leaf',
    title: 'Palm-Leaf Tālēgara Folio',
    subtitle: 'Incised Tigalari-Grantha script on seasoned palmyra strip',
    medium: 'Palmyra leaf & lampblack ink',
    century: 'c. 18th Century CE',
    imageUrl: '/src/assets/images/palm_leaf_manuscript_1797944914334.jpg',
  },
  {
    id: 'stone-shasana',
    title: 'Udupi Stone Kalbaruvu Tablet',
    subtitle: 'Weathered laterite epigraphic record from coastal Tulunadu',
    medium: 'Chiseled laterite stone',
    century: 'c. 14th Century CE',
    imageUrl: '/src/assets/images/stone_inscription_folio_1797944913692.jpg',
  },
];

/**
 * Hardcoded mock JSON simulating the response from a future
 * Python FastAPI / Flask `/scan` OCR & transliteration endpoint.
 */
export const MOCK_SCAN_RESPONSE: ScanResponse = {
  status: 'success',
  scriptFamily: 'Tulu-Tigalari',
  variant: 'Mangaluru Coastal Standard (Nēro Tuḷu)',
  processingTimeMs: 840,
  words: [
    {
      id: 'word-nir',
      indexLabel: '01',
      detectedScriptLabel: 'Tigalari Glyph Cluster [nī-r]',
      tigalariCodepoints: 'U+1139E · U+113C4 · U+113AD',
      kannadaOrthography: 'ನೀರ್',
      transliteration: 'nīr',
      ipa: '/niːɾɯ/',
      englishMeaning: 'water',
      translations: {
        english: 'water',
        kannada: 'ನೀರು',
        malayalam: 'വെള്ളം',
        tulu: 'ನೀರ್',
      },
      lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
      usageNote:
        'Terminates with the characteristic unrounded half-u (kuṭru ugāro) marked with virāma in Nēro Tuḷu orthography.',
      confidence: 0.96,
      audioDurationSec: 1.1,
      audioUrl: '/mock-audio/nir.wav',
      boundingBox: { x: 29, y: 24, width: 22, height: 14 },
    },
    {
      id: 'word-ill',
      indexLabel: '02',
      detectedScriptLabel: 'Tigalari Glyph Cluster [i-ll]',
      tigalariCodepoints: 'U+11382 · U+113AE · U+113D0',
      kannadaOrthography: 'ಇಲ್ಲ್',
      transliteration: 'ill',
      ipa: '/ilːɯ/',
      englishMeaning: 'house',
      translations: {
        english: 'house',
        kannada: 'ಮನೆ',
        malayalam: 'വീട്',
        tulu: 'ಇಲ್ಲ್',
      },
      lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
      usageNote:
        'Geminated lateral consonant with word-final half-u; preserves the original Dravidian root meaning home or homestead.',
      confidence: 0.94,
      audioDurationSec: 1.0,
      audioUrl: '/mock-audio/ill.wav',
      boundingBox: { x: 54, y: 42, width: 20, height: 14 },
    },
    {
      id: 'word-uru',
      indexLabel: '03',
      detectedScriptLabel: 'Tigalari Glyph Cluster [ū-r-u]',
      tigalariCodepoints: 'U+11385 · U+113AD · U+113B8',
      kannadaOrthography: 'ಊರು',
      transliteration: 'ūru',
      ipa: '/uːɾu/',
      englishMeaning: 'town',
      translations: {
        english: 'town',
        kannada: 'ಊರು',
        malayalam: 'പട്ടണം',
        tulu: 'ಊರು',
      },
      lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
      usageNote:
        'Long initial rounded vowel harmonizes the final syllable to a full rounded -u vowel.',
      confidence: 0.95,
      audioDurationSec: 1.2,
      audioUrl: '/mock-audio/uru.wav',
      boundingBox: { x: 34, y: 61, width: 24, height: 14 },
    },
  ],
};

export function getWordTranslations(word: ScannedWord) {
  return {
    english: word.translations?.english ?? word.englishMeaning,
    kannada: word.translations?.kannada ?? word.kannadaOrthography,
    malayalam: word.translations?.malayalam ?? '—',
    tulu: word.translations?.tulu ?? word.kannadaOrthography,
  };
}

/**
 * Simulated API call to `/scan`.
 *
 * Replace the mocked Promise block below with a real `fetch()` request
 * when connecting to your Python FastAPI or Flask backend:
 *
 *   const formData = new FormData();
 *   formData.append('file', file);
 *   const res = await fetch('http://localhost:8000/scan', {
 *     method: 'POST',
 *     body: formData,
 *   });
 *   return (await res.json()) as ScanResponse;
 */
export async function scanManuscriptImage(_imageSource: File | string): Promise<ScanResponse> {
  await new Promise((resolve) => setTimeout(resolve, 850));

  return {
    ...MOCK_SCAN_RESPONSE,
    processingTimeMs: 840,
  };
}

/**
 * Plays a gentle synthesized acoustic cue + optional Web Speech pronunciation
 * so the mock audio playback button works deterministically across browsers.
 */
export function playMockPronunciation(
  word: ScannedWord,
  onComplete: () => void
): () => void {
  let cancelled = false;
  let audioCtx: AudioContext | null = null;

  const finish = () => {
    if (!cancelled) {
      cancelled = true;
      onComplete();
    }
  };

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
      const now = audioCtx.currentTime;
      const baseFreq =
        word.transliteration === 'nīr' ? 329.63 : word.transliteration === 'ill' ? 293.66 : 261.63;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.7);
    }
  } catch {
    // Ignore audio context restrictions
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        word.transliteration === 'nīr'
          ? 'neer'
          : word.transliteration === 'ill'
            ? 'ill'
            : 'ooru'
      );
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      utterance.lang = 'en-IN';
      utterance.onend = () => finish();
      utterance.onerror = () => finish();
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback timeout below handles completion
    }
  }

  const fallbackTimer = window.setTimeout(() => {
    finish();
  }, Math.round(word.audioDurationSec * 1000));

  return () => {
    cancelled = true;
    window.clearTimeout(fallbackTimer);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => { });
    }
  };
}
