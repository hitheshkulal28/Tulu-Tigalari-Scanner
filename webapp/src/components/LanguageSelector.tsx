import React from 'react';
import { motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { TranslationLanguage } from '../types/scanner';

export interface LanguageOption {
  id: TranslationLanguage;
  shortLabel: string;
  label: string;
  nativeLabel: string;
  activeText: string;
  activeBg: string;
  scriptFont?: boolean;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    id: 'english',
    shortLabel: 'EN',
    label: 'English',
    nativeLabel: 'English',
    activeText: 'text-amber-200',
    activeBg: 'bg-amber-400/18 border-amber-300/50 shadow-[0_0_20px_rgba(251,191,36,0.22)]',
  },
  {
    id: 'kannada',
    shortLabel: 'KN',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    activeText: 'text-cyan-200',
    activeBg: 'bg-cyan-400/18 border-cyan-300/50 shadow-[0_0_20px_rgba(34,211,238,0.24)]',
    scriptFont: true,
  },
  {
    id: 'malayalam',
    shortLabel: 'ML',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    activeText: 'text-indigo-200',
    activeBg: 'bg-indigo-400/20 border-indigo-300/50 shadow-[0_0_20px_rgba(129,140,248,0.25)]',
    scriptFont: true,
  },
  {
    id: 'tulu',
    shortLabel: 'TUL',
    label: 'Tulu',
    nativeLabel: 'ತುಳು',
    activeText: 'text-emerald-200',
    activeBg: 'bg-emerald-400/18 border-emerald-300/50 shadow-[0_0_20px_rgba(52,211,153,0.22)]',
    scriptFont: true,
  },
];

interface LanguageSelectorProps {
  selectedLanguage: TranslationLanguage;
  onSelectLanguage: (lang: TranslationLanguage) => void;
  layoutGroupId?: string;
  label?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguage,
  onSelectLanguage,
  layoutGroupId = 'translation-lang-pill',
  label = 'Language',
}) => {
  return (
    <div
      className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      role="radiogroup"
      aria-label="Select website language"
    >
      <span className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
        <Languages className="w-3.5 h-3.5 text-cyan-300" />
        <span className="hidden sm:inline">{label}</span>
      </span>

      {LANGUAGE_OPTIONS.map((option) => {
        const isSelected = selectedLanguage === option.id;
        return (
          <motion.button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectLanguage(option.id)}
            className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
              isSelected ? option.activeText : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className={`absolute inset-0 rounded-full border ${option.activeBg}`}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span className="font-mono text-[10px] opacity-75">{option.shortLabel}</span>
              <span style={option.scriptFont ? { fontFamily: 'var(--font-script)' } : undefined}>
                {option.nativeLabel}
              </span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};
