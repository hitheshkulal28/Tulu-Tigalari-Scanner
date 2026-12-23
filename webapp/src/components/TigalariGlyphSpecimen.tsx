import React from 'react';
import { motion } from 'framer-motion';

interface TigalariGlyphSpecimenProps {
  wordId: string;
  kannadaOrthography: string;
  transliteration: string;
  codepoints: string;
  placeholderLabel?: string;
  codepointsLabel?: string;
}

/**
 * Calligraphic SVG specimen representing the incised Tigalari-Grantha
 * glyph cluster alongside the standard Kannada-script Tulu orthography.
 */
export const TigalariGlyphSpecimen: React.FC<TigalariGlyphSpecimenProps> = ({
  wordId,
  kannadaOrthography,
  transliteration,
  codepoints,
  placeholderLabel = 'Detected Script Placeholder',
  codepointsLabel = 'Tigalari Codepoints',
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-black/30 border border-white/10">
      <div className="flex items-center gap-4">
        <motion.div
          key={wordId}
          initial={{ opacity: 0.5, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="w-24 h-20 rounded-xl bg-white/[0.04] border border-cyan-400/20 shadow-[inset_0_0_24px_rgba(34,211,238,0.08)] flex items-center justify-center shrink-0"
          aria-label={`Tigalari script specimen for ${transliteration}`}
        >
          {wordId === 'word-nir' && (
            <svg
              viewBox="0 0 120 80"
              className="w-20 h-14 text-cyan-200 drop-shadow-[0_0_8px_rgba(34,211,238,0.35)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 52 C22 30, 38 24, 42 42 C44 52, 34 56, 30 48" />
              <path d="M42 36 C48 22, 62 24, 62 42 C62 54, 52 56, 48 48" />
              <path d="M28 20 C42 14, 58 14, 68 22" />
              <path d="M74 34 C82 26, 94 30, 92 44 C90 54, 78 54, 78 44" />
              <path d="M92 22 L98 15" />
            </svg>
          )}
          {wordId === 'word-ill' && (
            <svg
              viewBox="0 0 120 80"
              className="w-20 h-14 text-cyan-200 drop-shadow-[0_0_8px_rgba(34,211,238,0.35)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M26 28 C20 34, 22 48, 34 48 C44 48, 46 34, 38 28" />
              <path d="M34 20 C44 16, 52 24, 48 38" />
              <path d="M58 46 C56 30, 72 24, 76 42 C78 52, 68 56, 62 48" />
              <path d="M76 46 C78 30, 94 26, 96 42 C98 52, 88 56, 82 48" />
              <path d="M96 22 L102 15" />
            </svg>
          )}
          {wordId === 'word-uru' && (
            <svg
              viewBox="0 0 120 80"
              className="w-20 h-14 text-cyan-200 drop-shadow-[0_0_8px_rgba(34,211,238,0.35)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M24 38 C20 26, 36 20, 44 32 C50 42, 42 54, 28 52 C22 51, 20 46, 24 42" />
              <path d="M44 26 C52 20, 62 24, 60 36" />
              <path d="M70 36 C74 26, 90 26, 92 40 C94 52, 80 56, 72 48" />
              <path d="M72 52 C82 58, 96 56, 102 46" />
            </svg>
          )}
        </motion.div>

        <div>
          <p className="text-[11px] font-medium tracking-widest uppercase text-slate-400">
            {placeholderLabel}
          </p>
          <p
            className="text-3xl sm:text-4xl font-semibold text-white mt-1 tracking-normal"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {kannadaOrthography}
          </p>
        </div>
      </div>

      <div className="text-left sm:text-right">
        <p className="text-xs text-slate-400">{codepointsLabel}</p>
        <p className="text-xs font-mono tabular-nums text-cyan-300/90 mt-1">{codepoints}</p>
      </div>
    </div>
  );
};
