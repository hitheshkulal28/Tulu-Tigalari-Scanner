import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Volume2 } from 'lucide-react';
import {
  MOCK_SCAN_RESPONSE,
  getWordTranslations,
  playMockPronunciation,
} from '../services/scanApi';
import { ScannedWord, TranslationLanguage } from '../types/scanner';
import { LANGUAGE_OPTIONS, LanguageSelector } from './LanguageSelector';

const EQ_MINI_HEIGHTS = [0.5, 0.9, 0.65, 1.0, 0.7];

interface LexiconTabProps {
  selectedLanguage: TranslationLanguage;
  onSelectLanguage: (lang: TranslationLanguage) => void;
}

export const LexiconTab: React.FC<LexiconTabProps> = ({
  selectedLanguage,
  onSelectLanguage,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);

  const handlePlayRow = (word: ScannedWord) => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
      stopAudioRef.current = null;
    }
    if (playingId === word.id) {
      setPlayingId(null);
      return;
    }
    setPlayingId(word.id);
    stopAudioRef.current = playMockPronunciation(word, () => {
      setPlayingId((curr) => (curr === word.id ? null : curr));
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-cyan-300/80">
            Reference Corpus · Nēro Tuḷu Orthography
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-1.5">
            Mangaluru Tulu Specimen Lexicon
          </h2>
          <p className="text-sm text-slate-300/85 max-w-xl mt-2">
            Core vocabulary returned by the optical scanner, preserving word-final half-u (
            <span className="italic text-cyan-200">kuṭru ugāro</span>) and vowel harmony.
          </p>
        </div>
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onSelectLanguage={onSelectLanguage}
          layoutGroupId="lexicon-lang-pill"
        />
      </div>

      <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-medium uppercase tracking-wider text-slate-400">
                <th className="py-4 px-5">Index</th>
                <th className="py-4 px-5">Script Form</th>
                <th className="py-4 px-5">Transliteration</th>
                <th className="py-4 px-5">IPA</th>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isLangActive = selectedLanguage === opt.id;
                  return (
                    <th key={opt.id} className="py-4 px-5">
                      <button
                        type="button"
                        onClick={() => onSelectLanguage(opt.id)}
                        className={`inline-flex items-center gap-1.5 uppercase tracking-wider transition-colors ${
                          isLangActive ? opt.activeText : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isLangActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                        )}
                      </button>
                    </th>
                  );
                })}
                <th className="py-4 px-5 text-right">Pronunciation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {MOCK_SCAN_RESPONSE.words.map((word, index) => {
                const isPlaying = playingId === word.id;
                const t = getWordTranslations(word);
                return (
                  <motion.tr
                    key={word.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.25 }}
                    className="hover:bg-white/[0.04] transition-colors"
                  >
                    <td className="py-4 px-5 font-mono tabular-nums text-xs text-slate-400">
                      {word.indexLabel}
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className="text-2xl font-semibold text-white"
                        style={{ fontFamily: 'var(--font-script)' }}
                      >
                        {word.kannadaOrthography}
                      </span>
                      <span className="block text-xs font-mono text-cyan-300/80 mt-0.5">
                        {word.tigalariCodepoints}
                      </span>
                    </td>
                    <td className="py-4 px-5 font-serif text-2xl font-semibold text-white">
                      {word.transliteration}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs text-slate-300">{word.ipa}</td>
                    {LANGUAGE_OPTIONS.map((opt) => {
                      const isLangActive = selectedLanguage === opt.id;
                      return (
                        <td
                          key={opt.id}
                          className={`py-4 px-5 transition-colors ${
                            isLangActive ? 'bg-white/[0.05]' : ''
                          }`}
                        >
                          <span
                            className={`${opt.scriptFont ? 'text-lg' : 'text-sm'} font-medium ${
                              isLangActive ? opt.activeText : 'text-slate-300'
                            } ${opt.id === 'english' ? 'capitalize' : ''}`}
                            style={opt.scriptFont ? { fontFamily: 'var(--font-script)' } : undefined}
                          >
                            {t[opt.id]}
                          </span>
                        </td>
                      );
                    })}
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-3">
                        {isPlaying && (
                          <div className="flex items-end gap-0.5 h-5" aria-hidden="true">
                            {EQ_MINI_HEIGHTS.map((h, i) => (
                              <span
                                key={i}
                                style={{
                                  height: `${Math.round(h * 18)}px`,
                                  animationDelay: `${i * 75}ms`,
                                }}
                                className="w-0.5 rounded-full eq-bar-active bg-cyan-300"
                              />
                            ))}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => handlePlayRow(word)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${isPlaying
                            ? 'bg-amber-300 text-slate-950 font-semibold'
                            : 'bg-white/10 text-white border border-white/10 hover:bg-white/20'
                            }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isPlaying ? 'Playing' : 'Listen'}</span>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const ScriptGuideTab: React.FC = () => {
  const articles = [
    {
      kicker: '01 · Medium',
      title: 'Palm-Leaf Tālēgara',
      body: 'Traditionally incised with an iron stylus onto seasoned palmyra fronds and rubbed with charcoal oil. Preprocessing requires adaptive contrast thresholding to separate horizontal leaf fibers from rounded Tigalari ligatures.',
      accent: 'hover:border-cyan-400/35',
    },
    {
      kicker: '02 · Epigraphy',
      title: 'Stone Kalbaruvu Inscriptions',
      body: 'Laterite and granite inscriptions across Udupi and Mangaluru preserve royal grants and temple records. Raking light shadows shift character edges, making multi-scale deskewing essential before character segmentation.',
      accent: 'hover:border-indigo-400/35',
    },
    {
      kicker: '03 · Phonology',
      title: 'Half-U & Vowel Harmony',
      body: 'Authentic Tulu distinguishes word-final unrounded half-u in nīr (water) and ill (house) from rounded full-u in ūru (town), guiding accurate transliteration and speech synthesis.',
      accent: 'hover:border-amber-400/35',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest uppercase text-cyan-300/80">
          Epigraphic Context
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-1.5">
          Reading Tulu-Tigalari Manuscripts
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((item, idx) => (
          <motion.article
            key={item.kicker}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.08 }}
            className={`bg-white/[0.04] backdrop-blur-2xl border border-white/10 ${item.accent} transition-colors shadow-2xl rounded-2xl p-6`}
          >
            <p className="text-xs font-mono tabular-nums text-cyan-300/80">{item.kicker}</p>
            <h3 className="font-serif text-2xl font-semibold text-white mt-2">{item.title}</h3>
            <p className="text-sm text-slate-300/90 leading-relaxed mt-3">{item.body}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export const ApiSpecTab: React.FC = () => {
  const [copiedBlock, setCopiedBlock] = useState<'frontend' | 'python' | null>(null);

  const frontendSnippet = `export async function scanManuscriptImage(imageSource: File | string): Promise<ScanResponse> {
  const formData = new FormData();
  if (imageSource instanceof File) {
    formData.append('file', imageSource);
  } else {
    const blob = await (await fetch(imageSource)).blob();
    formData.append('file', blob, 'manuscript.jpg');
  }

  const res = await fetch('http://localhost:8000/scan', {
    method: 'POST',
    body: formData,
  });
  return (await res.json()) as ScanResponse;
}`;

  const pythonSnippet = `from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.post("/scan")
async def scan_manuscript(file: UploadFile = File(...)):
    image_bytes = await file.read()
    # 1. Preprocess (OpenCV deskew + binarization)
    # 2. Tigalari glyph OCR / CRNN inference
    # 3. Transliterate & map dictionary gloss
    return {
        "status": "success",
        "scriptFamily": "Tulu-Tigalari",
        "variant": "Mangaluru Coastal Standard (Nēro Tuḷu)",
        "processingTimeMs": 320,
        "words": [...]
    }`;

  const handleCopy = (block: 'frontend' | 'python', text: string) => {
    navigator.clipboard?.writeText(text).catch(() => { });
    setCopiedBlock(block);
    window.setTimeout(() => setCopiedBlock(null), 1600);
  };

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-widest uppercase text-cyan-300/80">
          Backend Extension Contract
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-1.5">
          Plugging in Python FastAPI or Flask
        </h2>
        <p className="text-sm text-slate-300/90 leading-relaxed mt-2">
          All scanning logic is isolated in{' '}
          <span className="font-mono text-xs text-cyan-300">src/services/scanApi.ts</span> with the
          typed <span className="font-mono text-xs text-cyan-300">ScanResponse</span> contract in{' '}
          <span className="font-mono text-xs text-cyan-300">src/types/scanner.ts</span>. Swap the
          simulated promise for a live <span className="font-mono text-xs">fetch()</span> call when
          your Python server is ready.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-white">
              Frontend Hook (src/services/scanApi.ts)
            </h3>
            <button
              type="button"
              onClick={() => handleCopy('frontend', frontendSnippet)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
            >
              {copiedBlock === 'frontend' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cyan-300" />
                  <span className="text-cyan-200">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-4 text-xs font-mono leading-relaxed text-slate-200 overflow-x-auto bg-black/40 p-4 rounded-xl border border-white/10">
            {frontendSnippet}
          </pre>
        </div>

        <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-sm font-semibold text-white">Python FastAPI /scan Endpoint</h3>
            <button
              type="button"
              onClick={() => handleCopy('python', pythonSnippet)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors"
            >
              {copiedBlock === 'python' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cyan-300" />
                  <span className="text-cyan-200">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-4 text-xs font-mono leading-relaxed text-slate-200 overflow-x-auto bg-black/40 p-4 rounded-xl border border-white/10">
            {pythonSnippet}
          </pre>
        </div>
      </div>

      {/* Live Contract Preview */}
      <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl rounded-2xl p-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h3 className="text-sm font-semibold text-white">Expected ScanResponse JSON Payload</h3>
          <span className="text-xs font-mono text-cyan-300">application/json</span>
        </div>
        <pre className="mt-4 text-xs font-mono leading-relaxed text-cyan-100/90 overflow-x-auto bg-black/40 p-4 rounded-xl border border-white/10 max-h-72">
          {JSON.stringify(MOCK_SCAN_RESPONSE, null, 2)}
        </pre>
      </div>
    </div>
  );
};
