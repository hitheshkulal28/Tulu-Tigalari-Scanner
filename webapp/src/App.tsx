/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageSelector } from './components/LanguageSelector';
import { ObsidianBackdrop } from './components/ObsidianBackdrop';
import { ScannerWorkbench } from './components/ScannerWorkbench';
import { ApiSpecTab, LexiconTab, ScriptGuideTab } from './components/TabViews';
import { UI_TRANSLATIONS } from './i18n/translations';
import { TranslationLanguage } from './types/scanner';

type ActiveTab = 'scanner' | 'lexicon' | 'guide' | 'api';

const NAV_TAB_IDS: ActiveTab[] = ['scanner', 'lexicon', 'guide', 'api'];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('scanner');
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>('palm-leaf');
  const [selectedLanguage, setSelectedLanguage] = useState<TranslationLanguage>('english');
  const [externalSampleTrigger, setExternalSampleTrigger] = useState(0);

  const ui = UI_TRANSLATIONS[selectedLanguage];
  const navTabs = NAV_TAB_IDS.map((id) => ({ id, label: ui.nav[id] }));

  const handleLoadSampleFolio = () => {
    setActiveTab('scanner');
    setExternalSampleTrigger((count) => count + 1);
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-100">
      <ObsidianBackdrop />

      {/* Top Navigation with Floating Magnetic Navbar Pill */}
      <header className="sticky top-0 z-30 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('scanner')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 rounded"
          >
            {ui.brandTitle}
          </button>

          {/* Zone 2: Floating Magnetic Pill Navbar with shared layoutId */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/[0.05] backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/20 shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLoadSampleFolio}
              className="px-4 py-2 text-xs font-semibold text-cyan-100 bg-cyan-400/15 border border-cyan-400/35 rounded-full backdrop-blur-xl hover:bg-cyan-400/25 transition-colors whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.16)] focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              {ui.loadSampleFolio}
            </motion.button>
          </div>
        </div>

        {/* Global Website Language Switcher Bar */}
        <div className="max-w-6xl mx-auto mt-3 flex justify-center md:justify-end">
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onSelectLanguage={setSelectedLanguage}
            layoutGroupId="global-lang-pill"
            label={ui.translateLabel}
          />
        </div>

        {/* Mobile Compact Pill Bar */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-3 flex items-center justify-center gap-1 p-1 rounded-full bg-white/[0.05] backdrop-blur-2xl border border-white/10 shadow-xl overflow-x-auto"
        >
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/15 border border-white/20"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content with Smooth Tab Transitions */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'scanner' && (
              <ScannerWorkbench
                selectedSampleId={selectedSampleId}
                onSelectSample={setSelectedSampleId}
                selectedLanguage={selectedLanguage}
                onSelectLanguage={setSelectedLanguage}
                externalSampleTrigger={externalSampleTrigger}
              />
            )}
            {activeTab === 'lexicon' && (
              <LexiconTab
                selectedLanguage={selectedLanguage}
                onSelectLanguage={setSelectedLanguage}
              />
            )}
            {activeTab === 'guide' && <ScriptGuideTab selectedLanguage={selectedLanguage} />}
            {activeTab === 'api' && <ApiSpecTab selectedLanguage={selectedLanguage} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/10 py-6 bg-black/25 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{ui.footerText}</p>
          <div className="flex items-center gap-5">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
