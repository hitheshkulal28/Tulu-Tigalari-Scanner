import { TranslationLanguage } from '../types/scanner';

export interface UiDictionary {
  brandTitle: string;
  nav: {
    scanner: string;
    lexicon: string;
    guide: string;
    api: string;
  };
  loadSampleFolio: string;
  translateLabel: string;
  footerText: string;
  scanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tokensMatched: string;
    opticalStage: string;
    opticalStageSub: string;
    uploadImage: string;
    liveCamera: string;
    cancel: string;
    captureFrame: string;
    retryCamera: string;
    cameraUnavailable: string;
    cameraDenied: string;
    dropPrompt: string;
    dropSub: string;
    loadedPrefix: string;
    noManuscript: string;
    chooseDifferentFile: string;
    archivalSpecimens: string;
    scanManuscript: string;
    scanningManuscript: string;
    pipelineSteps: [string, string, string];
    errorNoPreview: string;
    errorInvalidFile: string;
    errorScanFailed: string;
    outputStackEyebrow: string;
    awaitingTitle: string;
    awaitingBodyPrefix: string;
    awaitingBodySuffix: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    detectedTokens: string;
    transliteration: string;
    translationHeading: string;
    selectLanguageLabel: string;
    phonologicalContext: string;
    playAudioPrefix: string;
    playingPrefix: string;
    detectedScriptPlaceholder: string;
    tigalariCodepoints: string;
  };
  samples: Record<string, { title: string; century: string }>;
  wordNotes: Record<string, { lexicalCategory: string; usageNote: string }>;
  lexicon: {
    eyebrow: string;
    title: string;
    subtitlePrefix: string;
    subtitleTerm: string;
    subtitleSuffix: string;
    colIndex: string;
    colScriptForm: string;
    colTransliteration: string;
    colIpa: string;
    colPronunciation: string;
    listen: string;
    playing: string;
  };
  guide: {
    eyebrow: string;
    title: string;
    articles: {
      kicker: string;
      title: string;
      body: string;
      accent: string;
    }[];
  };
  api: {
    eyebrow: string;
    title: string;
    subtitle: string;
    frontendHookTitle: string;
    pythonEndpointTitle: string;
    payloadTitle: string;
    copy: string;
    copied: string;
  };
}

export const UI_TRANSLATIONS: Record<TranslationLanguage, UiDictionary> = {
  english: {
    brandTitle: 'Tigalari Reader',
    nav: {
      scanner: 'Scanner',
      lexicon: 'Lexicon',
      guide: 'Script Guide',
      api: 'API Spec',
    },
    loadSampleFolio: 'Load Sample Folio',
    translateLabel: 'Language',
    footerText: 'Tulu-Tigalari Smart Scanner & Web Reader · Coastal Karnataka Manuscript Preservation',
    scanner: {
      eyebrow: 'Coastal Karnataka Epigraphy · Tigalari-Grantha OCR',
      title: 'Tulu-Tigalari Smart Scanner & Web Reader',
      subtitle:
        'Capture or upload palm-leaf manuscripts and laterite stone inscriptions to isolate Tigalari script clusters, Mangaluru transliterations, and spoken audio readings.',
      tokensMatched: 'tokens matched',
      opticalStage: 'Optical Stage',
      opticalStageSub: 'Upload image or stream live camera feed',
      uploadImage: 'Upload Image',
      liveCamera: 'Live Camera',
      cancel: 'Cancel',
      captureFrame: 'Capture Frame',
      retryCamera: 'Retry Camera',
      cameraUnavailable:
        'Camera capture is unavailable in this browser context. Upload an image or choose an archival folio below.',
      cameraDenied:
        'Camera permission was denied or no camera device was found. You can upload an image or pick a specimen folio.',
      dropPrompt: 'Drop a manuscript photograph here, or browse files',
      dropSub: 'Supports PNG, JPG, and WEBP palm-leaf or stone inscription scans',
      loadedPrefix: 'Loaded:',
      noManuscript: 'No manuscript loaded',
      chooseDifferentFile: 'Choose different file',
      archivalSpecimens: 'Archival Specimens for Quick Testing',
      scanManuscript: 'Scan Manuscript',
      scanningManuscript: 'Scanning Manuscript...',
      pipelineSteps: ['Deskewing...', 'Binarizing...', 'Matching Tigalari glyphs...'],
      errorNoPreview: 'Upload an image, capture a camera frame, or select a sample folio first.',
      errorInvalidFile: 'Please select a valid image file (PNG, JPG, or WEBP).',
      errorScanFailed: 'Unable to complete manuscript scan. Please retry.',
      outputStackEyebrow: 'Optical Output Stack',
      awaitingTitle: 'Awaiting Manuscript Scan',
      awaitingBodyPrefix: 'Load a palm-leaf folio or stone inscription on the left and trigger',
      awaitingBodySuffix: 'to illuminate word regions, script glyphs, and spoken audio playback.',
      step1Title: '01 · Tigalari Glyph Cluster',
      step1Desc: 'Vector script specimen paired with Nēro Tuḷu Kannada-script orthography.',
      step2Title: '02 · Transliteration & 4-Language Gloss',
      step2Desc:
        'ISO 15919 diacritics, IPA pronunciation, and English, Kannada, Malayalam & Tulu translations.',
      step3Title: '03 · Acoustic Reader & Equalizer',
      step3Desc: 'Interactive audio playback with live frequency bar animation.',
      detectedTokens: 'Detected Tokens',
      transliteration: 'Transliteration',
      translationHeading: 'English Translation',
      selectLanguageLabel: 'Select Translation Language',
      phonologicalContext: 'Phonological Context',
      playAudioPrefix: 'Play Audio',
      playingPrefix: 'Playing',
      detectedScriptPlaceholder: 'Detected Script Placeholder',
      tigalariCodepoints: 'Tigalari Codepoints',
    },
    samples: {
      'palm-leaf': { title: 'Palm-Leaf Tālēgara Folio', century: 'c. 18th Century CE' },
      'stone-shasana': { title: 'Udupi Stone Kalbaruvu Tablet', century: 'c. 14th Century CE' },
    },
    wordNotes: {
      'word-nir': {
        lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
        usageNote:
          'Terminates with the characteristic unrounded half-u (kuṭru ugāro) marked with virāma in Nēro Tuḷu orthography.',
      },
      'word-ill': {
        lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
        usageNote:
          'Geminated lateral consonant with word-final half-u; preserves the original Dravidian root meaning home or homestead.',
      },
      'word-uru': {
        lexicalCategory: 'Noun · ಸೊತ್ತಪುದರ್',
        usageNote:
          'Long initial rounded vowel harmonizes the final syllable to a full rounded -u vowel.',
      },
    },
    lexicon: {
      eyebrow: 'Reference Corpus · Nēro Tuḷu Orthography',
      title: 'Mangaluru Tulu Specimen Lexicon',
      subtitlePrefix: 'Core vocabulary returned by the optical scanner, preserving word-final half-u (',
      subtitleTerm: 'kuṭru ugāro',
      subtitleSuffix: ') and vowel harmony.',
      colIndex: 'Index',
      colScriptForm: 'Script Form',
      colTransliteration: 'Transliteration',
      colIpa: 'IPA',
      colPronunciation: 'Pronunciation',
      listen: 'Listen',
      playing: 'Playing',
    },
    guide: {
      eyebrow: 'Epigraphic Context',
      title: 'Reading Tulu-Tigalari Manuscripts',
      articles: [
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
      ],
    },
    api: {
      eyebrow: 'Backend Extension Contract',
      title: 'Plugging in Python FastAPI or Flask',
      subtitle:
        'All scanning logic is isolated in src/services/scanApi.ts with the typed ScanResponse contract in src/types/scanner.ts. Swap the simulated promise for a live fetch() call when your Python server is ready.',
      frontendHookTitle: 'Frontend Hook (src/services/scanApi.ts)',
      pythonEndpointTitle: 'Python FastAPI /scan Endpoint',
      payloadTitle: 'Expected ScanResponse JSON Payload',
      copy: 'Copy',
      copied: 'Copied',
    },
  },

  kannada: {
    brandTitle: 'ತಿಗಳಾರಿ ಓದುಗ',
    nav: {
      scanner: 'ಸ್ಕ್ಯಾನರ್',
      lexicon: 'ಶಬ್ದಕೋಶ',
      guide: 'ಲಿಪಿ ಮಾರ್ಗದರ್ಶಿ',
      api: 'API ವಿವರ',
    },
    loadSampleFolio: 'ಮಾದರಿ ಪ್ರತಿ ಲೋಡ್ ಮಾಡಿ',
    translateLabel: 'ಭಾಷೆ',
    footerText: 'ತುಳು-ತಿಗಳಾರಿ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಮತ್ತು ವೆಬ್ ಓದುಗ · ಕರಾವಳಿ ಕರ್ನಾಟಕ ಹಸ್ತಪ್ರತಿ ಸಂರಕ್ಷಣೆ',
    scanner: {
      eyebrow: 'ಕರಾವಳಿ ಕರ್ನಾಟಕ ಶಾಸನಶಾಸ್ತ್ರ · ತಿಗಳಾರಿ-ಗ್ರಂಥ OCR',
      title: 'ತುಳು-ತಿಗಳಾರಿ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಮತ್ತು ವೆಬ್ ಓದುಗ',
      subtitle:
        'ತಿಗಳಾರಿ ಅಕ್ಷರ ಗುಚ್ಛಗಳು, ಮಂಗಳೂರು ಲಿಪ್ಯಂತರಣ ಮತ್ತು ಧ್ವನಿ ಉಚ್ಚಾರಣೆಯನ್ನು ಪಡೆಯಲು ತಾಳೆಗರಿ ಹಸ್ತಪ್ರತಿಗಳು ಅಥವಾ ಶಿಲಾಶಾಸನಗಳ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ.',
      tokensMatched: 'ಪದಗಳು ಪತ್ತೆಯಾಗಿವೆ',
      opticalStage: 'ದೃಶ್ಯ ವೇದಿಕೆ',
      opticalStageSub: 'ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಲೈವ್ ಕ್ಯಾಮೆರಾ ಬಳಸಿ',
      uploadImage: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
      liveCamera: 'ಲೈವ್ ಕ್ಯಾಮೆರಾ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      captureFrame: 'ಚಿತ್ರ ಸೆರೆಹಿಡಿಯಿರಿ',
      retryCamera: 'ಕ್ಯಾಮೆರಾ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      cameraUnavailable:
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಮಾದರಿ ಪ್ರತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      cameraDenied:
        'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಕ್ಯಾಮೆರಾ ಸಾಧನ ಕಂಡುಬಂದಿಲ್ಲ. ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿ ಪ್ರತಿಯನ್ನು ಆರಿಸಿ.',
      dropPrompt: 'ಹಸ್ತಪ್ರತಿಯ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಎಳೆದು ಬಿಡಿ, ಅಥವಾ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
      dropSub: 'PNG, JPG ಮತ್ತು WEBP ತಾಳೆಗರಿ ಅಥವಾ ಶಿಲಾಶಾಸನ ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ',
      loadedPrefix: 'ಲೋಡ್ ಆಗಿದೆ:',
      noManuscript: 'ಯಾವುದೇ ಹಸ್ತಪ್ರತಿ ಲೋಡ್ ಆಗಿಲ್ಲ',
      chooseDifferentFile: 'ಬೇರೆ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
      archivalSpecimens: 'ತ್ವರಿತ ಪರೀಕ್ಷೆಗಾಗಿ ದಾಖಲೆ ಮಾದರಿಗಳು',
      scanManuscript: 'ಹಸ್ತಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
      scanningManuscript: 'ಹಸ್ತಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಆಗುತ್ತಿದೆ...',
      pipelineSteps: ['ಓರೆ ಸರಿಪಡಿಸಲಾಗುತ್ತಿದೆ...', 'ಬೈನರೈಸ್ ಆಗುತ್ತಿದೆ...', 'ತಿಗಳಾರಿ ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತಿದೆ...'],
      errorNoPreview: 'ಮೊದಲು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಕ್ಯಾಮೆರಾದಿಂದ ಸೆರೆಹಿಡಿಯಿರಿ ಅಥವಾ ಮಾದರಿ ಪ್ರತಿಯನ್ನು ಆರಿಸಿ.',
      errorInvalidFile: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಚಿತ್ರ ಫೈಲ್ (PNG, JPG, ಅಥವಾ WEBP) ಆಯ್ಕೆಮಾಡಿ.',
      errorScanFailed: 'ಹಸ್ತಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      outputStackEyebrow: 'ದೃಶ್ಯ ಫಲಿತಾಂಶ ವಿಭಾಗ',
      awaitingTitle: 'ಹಸ್ತಪ್ರತಿ ಸ್ಕ್ಯಾನ್‌ಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ',
      awaitingBodyPrefix: 'ಎಡಭಾಗದಲ್ಲಿ ತಾಳೆಗರಿ ಅಥವಾ ಶಿಲಾಶಾಸನ ಪ್ರತಿಯನ್ನು ಲೋಡ್ ಮಾಡಿ ಮತ್ತು',
      awaitingBodySuffix: 'ಒತ್ತಿ ಪದ ಭಾಗಗಳು, ಲಿಪಿ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಧ್ವನಿ ಉಚ್ಚಾರಣೆಯನ್ನು ವೀಕ್ಷಿಸಿ.',
      step1Title: '01 · ತಿಗಳಾರಿ ಅಕ್ಷರ ಗುಚ್ಛ',
      step1Desc: 'ನೇರು ತುಳು ಕನ್ನಡ-ಲಿಪಿ ಪದದೊಂದಿಗೆ ತಿಗಳಾರಿ ರೇಖಾಚಿತ್ರ ಮಾದರಿ.',
      step2Title: '02 · ಲಿಪ್ಯಂತರಣ ಮತ್ತು 4-ಭಾಷಾ ಅನುವಾದ',
      step2Desc: 'ISO 15919 ಲಿಪ್ಯಂತರಣ, IPA ಉಚ್ಚಾರಣೆ ಮತ್ತು ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ, ಮಲಯಾಳಂ, ತುಳು ಅರ್ಥಗಳು.',
      step3Title: '03 · ಧ್ವನಿ ಓದುಗ ಮತ್ತು ಈಕ್ವಲೈಜರ್',
      step3Desc: 'ಲೈವ್ ತರಂಗ ಅನಿಮೇಷನ್‌ನೊಂದಿಗೆ ಸಂವಾದಾತ್ಮಕ ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್.',
      detectedTokens: 'ಪತ್ತೆಯಾದ ಪದಗಳು',
      transliteration: 'ಲಿಪ್ಯಂತರಣ',
      translationHeading: 'ಕನ್ನಡ ಅನುವಾದ',
      selectLanguageLabel: 'ಅನುವಾದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      phonologicalContext: 'ಧ್ವನಿಶಾಸ್ತ್ರೀಯ ವಿವರಣೆ',
      playAudioPrefix: 'ಧ್ವನಿ ಕೇಳಿ',
      playingPrefix: 'ಪ್ಲೇ ಆಗುತ್ತಿದೆ',
      detectedScriptPlaceholder: 'ಪತ್ತೆಯಾದ ಲಿಪಿ ಮಾದರಿ',
      tigalariCodepoints: 'ತಿಗಳಾರಿ ಕೋಡ್‌ಪಾಯಿಂಟ್‌ಗಳು',
    },
    samples: {
      'palm-leaf': { title: 'ತಾಳೆಗರಿ ಹಸ್ತಪ್ರತಿ ಪುಟ', century: 'ಸು. 18ನೇ ಶತಮಾನ' },
      'stone-shasana': { title: 'ಉಡುಪಿ ಕಲ್ಬರುವು ಶಿಲಾಶಾಸನ', century: 'ಸು. 14ನೇ ಶತಮಾನ' },
    },
    wordNotes: {
      'word-nir': {
        lexicalCategory: 'ನಾಮಪದ · ಸೊತ್ತಪುದರ್',
        usageNote:
          'ನೇರು ತುಳು ಬರವಣಿಗೆಯಲ್ಲಿ ವಿರಾಮ ಚಿಹ್ನೆಯೊಂದಿಗೆ ಗುರುತಿಸಲಾದ ವಿಶಿಷ್ಟ ಅರ್ಧ-ಉಕಾರ (ಕುಟ್ರು ಉಗಾರೋ) ದೊಂದಿಗೆ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.',
      },
      'word-ill': {
        lexicalCategory: 'ನಾಮಪದ · ಸೊತ್ತಪುದರ್',
        usageNote:
          'ಪದಾಂತ್ಯದ ಅರ್ಧ-ಉಕಾರ ಹೊಂದಿರುವ ದ್ವಿತ್ವ ಲಕಾರ; ಮನೆ ಅಥವಾ ನಿವಾಸ ಎಂಬ ಮೂಲ ದ್ರಾವಿಡ ಧಾತುವನ್ನು ಉಳಿಸಿಕೊಂಡಿದೆ.',
      },
      'word-uru': {
        lexicalCategory: 'ನಾಮಪದ · ಸೊತ್ತಪುದರ್',
        usageNote:
          'ಆರಂಭದ ದೀರ್ಘ ಉಕಾರವು ಅಂತ್ಯದ ಅಕ್ಷರವನ್ನು ಪೂರ್ಣ ವೃತ್ತಾಕಾರದ -ಉ ಸ್ವರದೊಂದಿಗೆ ಸಮನ್ವಯಗೊಳಿಸುತ್ತದೆ.',
      },
    },
    lexicon: {
      eyebrow: 'ಉಲ್ಲೇಖ ಕೋಶ · ನೇರು ತುಳು ಬರವಣಿಗೆ',
      title: 'ಮಂಗಳೂರು ತುಳು ಮಾದರಿ ಶಬ್ದಕೋಶ',
      subtitlePrefix: 'ಪದಾಂತ್ಯದ ಅರ್ಧ-ಉಕಾರ (',
      subtitleTerm: 'ಕುಟ್ರು ಉಗಾರೋ',
      subtitleSuffix: ') ಮತ್ತು ಸ್ವರ ಸಾಮರಸ್ಯವನ್ನು ಕಾಪಾಡುವ ದೃಶ್ಯ ಸ್ಕ್ಯಾನರ್‌ನ ಮೂಲ ಶಬ್ದಕೋಶ.',
      colIndex: 'ಕ್ರಮಾಂಕ',
      colScriptForm: 'ಲಿಪಿ ರೂಪ',
      colTransliteration: 'ಲಿಪ್ಯಂತರಣ',
      colIpa: 'IPA',
      colPronunciation: 'ಉಚ್ಚಾರಣೆ',
      listen: 'ಕೇಳಿ',
      playing: 'ಪ್ಲೇ ಆಗುತ್ತಿದೆ',
    },
    guide: {
      eyebrow: 'ಶಾಸನಶಾಸ್ತ್ರೀಯ ಹಿನ್ನೆಲೆ',
      title: 'ತುಳು-ತಿಗಳಾರಿ ಹಸ್ತಪ್ರತಿಗಳನ್ನು ಓದುವುದು',
      articles: [
        {
          kicker: '01 · ಮಾಧ್ಯಮ',
          title: 'ತಾಳೆಗರಿ ಹಸ್ತಪ್ರತಿಗಳು',
          body: 'ಸಂಸ್ಕರಿಸಿದ ತಾಳೆಗರಿಗಳ ಮೇಲೆ ಕಬ್ಬಿಣದ ಲೇಖನಿಯಿಂದ ಕೆತ್ತಿ ಇದ್ದಿಲು ಎಣ್ಣೆ ಹಚ್ಚಿ ಬರೆಯಲಾಗುತ್ತಿತ್ತು. ಎಲೆಯ ನಾರುಗಳಿಂದ ತಿಗಳಾರಿ ಅಕ್ಷರಗಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಅಡಾಪ್ಟಿವ್ ಕಾಂಟ್ರಾಸ್ಟ್ ಥ್ರೆಶೋಲ್ಡಿಂಗ್ ಅಗತ್ಯವಿದೆ.',
          accent: 'hover:border-cyan-400/35',
        },
        {
          kicker: '02 · ಶಾಸನ',
          title: 'ಕಲ್ಬರುವು ಶಿಲಾಶಾಸನಗಳು',
          body: 'ಉಡುಪಿ ಮತ್ತು ಮಂಗಳೂರು ಭಾಗದ ಕಲ್ಲು ಶಾಸನಗಳು ರಾಜದಾನಗಳು ಮತ್ತು ದೇವಾಲಯದ ದಾಖಲೆಗಳನ್ನು ಸಂರಕ್ಷಿಸಿವೆ. ಬೆಳಕಿನ ನೆರಳುಗಳನ್ನು ಸರಿಪಡಿಸಿ ಅಕ್ಷರ ವಿಭಜನೆ ಮಾಡಲು ಬಹು-ಪ್ರಮಾಣದ ಡೆಸ್ಕ್ಯೂ ಅಗತ್ಯ.',
          accent: 'hover:border-indigo-400/35',
        },
        {
          kicker: '03 · ಧ್ವನಿಶಾಸ್ತ್ರ',
          title: 'ಅರ್ಧ-ಉ ಮತ್ತು ಸ್ವರ ಸಾಮರಸ್ಯ',
          body: 'ಶುದ್ಧ ತುಳು ಭಾಷೆಯು ನೀರ್ (water) ಮತ್ತು ಇಲ್ಲ್ (house) ಪದಗಳ ಅಂತ್ಯದ ಅರ್ಧ-ಉಕಾರವನ್ನು ಊರು (town) ಪದದ ಪೂರ್ಣ-ಉಕಾರದಿಂದ ಸ್ಪಷ್ಟವಾಗಿ ಬೇರ್ಪಡಿಸುತ್ತದೆ.',
          accent: 'hover:border-amber-400/35',
        },
      ],
    },
    api: {
      eyebrow: 'ಬ್ಯಾಕ್‌ಎಂಡ್ ವಿಸ್ತರಣಾ ಒಪ್ಪಂದ',
      title: 'Python FastAPI ಅಥವಾ Flask ಜೋಡಣೆ',
      subtitle:
        'ಎಲ್ಲಾ ಸ್ಕ್ಯಾನಿಂಗ್ ಲಾಜಿಕ್ src/services/scanApi.ts ನಲ್ಲಿ ಮತ್ತು ScanResponse ಟೈಪ್ src/types/scanner.ts ನಲ್ಲಿದೆ. ನಿಮ್ಮ Python ಸರ್ವರ್ ಸಿದ್ಧವಾದಾಗ fetch() ಕರೆಯನ್ನು ಜೋಡಿಸಿ.',
      frontendHookTitle: 'ಫ್ರಂಟ್‌ಎಂಡ್ ಹುಕ್ (src/services/scanApi.ts)',
      pythonEndpointTitle: 'Python FastAPI /scan ಎಂಡ್‌ಪಾಯಿಂಟ್',
      payloadTitle: 'ನಿರೀಕ್ಷಿತ ScanResponse JSON ಮಾದರಿ',
      copy: 'ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ',
    },
  },

  malayalam: {
    brandTitle: 'തിഗളാരി വായനക്കാരൻ',
    nav: {
      scanner: 'സ്കാനർ',
      lexicon: 'നിഘണ്ടു',
      guide: 'ലിപി സഹായി',
      api: 'API വിവരം',
    },
    loadSampleFolio: 'മാതൃകാ രേഖ ലോഡ് ചെയ്യുക',
    translateLabel: 'ഭാഷ',
    footerText: 'തുളു-തിഗളാരി സ്മാർട്ട് സ്കാനറും വെബ് റീഡറും · തീരദേശ കർണാടക കൈയെഴുത്തുപ്രതി സംരക്ഷണം',
    scanner: {
      eyebrow: 'തീരദേശ കർണാടക ലിപിശാസ്ത്രം · തിഗളാരി-ഗ്രന്ഥ OCR',
      title: 'തുളു-തിഗളാരി സ്മാർട്ട് സ്കാനറും വെബ് റീഡറും',
      subtitle:
        'തിഗളാരി അക്ഷരക്കൂട്ടങ്ങൾ, മംഗളൂരു ലിപ്യന്തരണം, ശബ്ദ ഉച്ചാരണം എന്നിവ വേർതിരിച്ചെടുക്കാൻ താളിയോല കൈയെഴുത്തുപ്രതികളോ ശിലാലിഖിതങ്ങളോ അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ ക്യാമറയിൽ പകർത്തുക.',
      tokensMatched: 'പദങ്ങൾ കണ്ടെത്തി',
      opticalStage: 'ഒപ്റ്റിക്കൽ സ്റ്റേജ്',
      opticalStageSub: 'ചിത്രം അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ തത്സമയ ക്യാമറ ഉപയോഗിക്കുക',
      uploadImage: 'ചിത്രം അപ്‌ലോഡ്',
      liveCamera: 'തത്സമയ ക്യാമറ',
      cancel: 'റദ്ദാക്കുക',
      captureFrame: 'ഫ്രെയിം പകർത്തുക',
      retryCamera: 'ക്യാമറ വീണ്ടും ശ്രമിക്കുക',
      cameraUnavailable:
        'ഈ ബ്രൗസറിൽ ക്യാമറ ലഭ്യമല്ല. ദയവായി ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ താഴെ നിന്ന് മാതൃക തിരഞ്ഞെടുക്കുക.',
      cameraDenied:
        'ക്യാമറ അനുമതി നിഷേധിച്ചു അല്ലെങ്കിൽ ക്യാമറ കണ്ടെത്താനായില്ല. ചിത്രം അപ്‌ലോഡ് ചെയ്യുകയോ മാതൃക തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.',
      dropPrompt: 'കൈയെഴുത്തുപ്രതിയുടെ ചിത്രം ഇവിടെ ഇടുക, അല്ലെങ്കിൽ ഫയൽ തിരഞ്ഞെടുക്കുക',
      dropSub: 'PNG, JPG, WEBP താളിയോല അല്ലെങ്കിൽ ശിലാലിഖിത സ്കാനുകൾ പിന്തുണയ്ക്കുന്നു',
      loadedPrefix: 'ലോഡ് ചെയ്തത്:',
      noManuscript: 'രേഖയൊന്നും ലോഡ് ചെയ്തിട്ടില്ല',
      chooseDifferentFile: 'മറ്റൊരു ഫയൽ തിരഞ്ഞെടുക്കുക',
      archivalSpecimens: 'വേഗത്തിലുള്ള പരിശോധനയ്ക്കുള്ള മാതൃകാ രേഖകൾ',
      scanManuscript: 'രേഖ സ്കാൻ ചെയ്യുക',
      scanningManuscript: 'രേഖ സ്കാൻ ചെയ്യുന്നു...',
      pipelineSteps: ['ചരിവ് ശരിയാക്കുന്നു...', 'ബൈനറൈസ് ചെയ്യുന്നു...', 'തിഗളാരി അക്ഷരങ്ങൾ പൊരുത്തപ്പെടുത്തുന്നു...'],
      errorNoPreview: 'ആദ്യം ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുക, ക്യാമറയിൽ പകർത്തുക, അല്ലെങ്കിൽ മാതൃക തിരഞ്ഞെടുക്കുക.',
      errorInvalidFile: 'ദയവായി സാധുവായ ഒരു ചിത്ര ഫയൽ (PNG, JPG, WEBP) തിരഞ്ഞെടുക്കുക.',
      errorScanFailed: 'സ്കാൻ പൂർത്തിയാക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.',
      outputStackEyebrow: 'ഒപ്റ്റിക്കൽ ഔട്ട്പുട്ട്',
      awaitingTitle: 'സ്കാനിനായി കാത്തിരിക്കുന്നു',
      awaitingBodyPrefix: 'ഇടതുവശത്ത് ഒരു താളിയോലയോ ശിലാലിഖിതമോ ലോഡ് ചെയ്ത്',
      awaitingBodySuffix: 'അമർത്തുക.',
      step1Title: '01 · തിഗളാരി അക്ഷരക്കൂട്ടം',
      step1Desc: 'നേരു തുളു കന്നഡ-ലിപി രൂപത്തോടൊപ്പമുള്ള വെക്റ്റർ അക്ഷര മാതൃക.',
      step2Title: '02 · ലിപ്യന്തരണവും 4-ഭാഷാ വിവർത്തനവും',
      step2Desc: 'ISO 15919 ലിപ്യന്തരണം, IPA ഉച്ചാരണം, ഇംഗ്ലീഷ്, കന്നഡ, മലയാളം, തുളു അർത്ഥങ്ങൾ.',
      step3Title: '03 · ശബ്ദ വായനക്കാരനും ഇക്വലൈസറും',
      step3Desc: 'തത്സമയ ഫ്രീക്വൻസി ബാർ ആനിമേഷനോടുകൂടിയ ശബ്ദ പ്ലേബാക്ക്.',
      detectedTokens: 'കണ്ടെത്തിയ പദങ്ങൾ',
      transliteration: 'ലിപ്യന്തരണം',
      translationHeading: 'മലയാളം വിവർത്തനം',
      selectLanguageLabel: 'വിവർത്തന ഭാഷ തിരഞ്ഞെടുക്കുക',
      phonologicalContext: 'ധ്വനിശാസ്ത്ര കുറിപ്പ്',
      playAudioPrefix: 'ശബ്ദം കേൾക്കുക',
      playingPrefix: 'കേൾപ്പിക്കുന്നു',
      detectedScriptPlaceholder: 'കണ്ടെത്തിയ ലിപി മാതൃക',
      tigalariCodepoints: 'തിഗളാരി കോഡ്പോയിന്റുകൾ',
    },
    samples: {
      'palm-leaf': { title: 'താളിയോല കൈയെഴുത്തുപ്രതി', century: 'ഏകദേശം 18-ാം നൂറ്റാണ്ട്' },
      'stone-shasana': { title: 'ഉഡുപ്പി കൽബരുവു ശിലാലിഖിതം', century: 'ഏകദേശം 14-ാം നൂറ്റാണ്ട്' },
    },
    wordNotes: {
      'word-nir': {
        lexicalCategory: 'നാമം · സൊത്തപುದರ್',
        usageNote:
          'നേരു തുളു എഴുത്തുരീതിയിൽ വിരാമ ചിഹ്നത്തോടെ രേഖപ്പെടുത്തുന്ന സവിശേഷമായ അർദ്ധ-ഉകാരത്തിൽ (കുട്രു ഉഗാരോ) അവസാനിക്കുന്നു.',
      },
      'word-ill': {
        lexicalCategory: 'നാമം · സൊത്തപುದರ್',
        usageNote:
          'പദാന്ത്യത്തിൽ അർദ്ധ-ഉകാരമുള്ള ഇരട്ടിച്ച ലകാരം; വീട് എന്ന അർത്ഥമുള്ള ദ്രാവിഡ മൂലരൂപം സംരക്ഷിക്കുന്നു.',
      },
      'word-uru': {
        lexicalCategory: 'നാമം · സൊത്തപುದರ್',
        usageNote:
          'തുടക്കത്തിലെ ദീർഘമായ ഉകാരം അവസാന അക്ഷരത്തെ പൂർണ്ണ -ഉ സ്വരവുമായി സമന്വയിപ്പിക്കുന്നു.',
      },
    },
    lexicon: {
      eyebrow: 'റഫറൻസ് കോർപ്പസ് · നേരു തുളു എഴുത്തുരീതി',
      title: 'മംഗളൂരു തുളു മാതൃകാ നിഘണ്ടു',
      subtitlePrefix: 'പദാന്ത്യ അർദ്ധ-ഉകാരം (',
      subtitleTerm: 'കുട്രു ഉഗാരോ',
      subtitleSuffix: ') സ്വരസാമഞ്ജസ്യവും സംരക്ഷിക്കുന്ന ഒപ്റ്റിക്കൽ സ്കാനറിലെ അടിസ്ഥാന പദാവലി.',
      colIndex: 'ക്രമം',
      colScriptForm: 'ലിപി രൂപം',
      colTransliteration: 'ലിപ്യന്തരണം',
      colIpa: 'IPA',
      colPronunciation: 'ഉച്ചാരണം',
      listen: 'കേൾക്കുക',
      playing: 'കേൾപ്പിക്കുന്നു',
    },
    guide: {
      eyebrow: 'ലിപിശാസ്ത്ര പശ്ചാത്തലം',
      title: 'തുളു-തിഗളാരി കൈയെഴുത്തുപ്രതികൾ വായിക്കുമ്പോൾ',
      articles: [
        {
          kicker: '01 · മാധ്യമം',
          title: 'താളിയോല കൈയെഴുത്തുപ്രതികൾ',
          body: 'പാകപ്പെടുത്തിയ പനയോലകളിൽ ഇരുമ്പ് നാരായം കൊണ്ട് എഴുതി കരിയെണ്ണ പുരട്ടിയാണ് നിർമ്മിച്ചിരുന്നത്. ഓലയിലെ നാരുകളിൽ നിന്ന് തിഗളാരി അക്ഷരങ്ങൾ വേർതിരിക്കാൻ അഡാപ്റ്റീവ് കോൺട്രാസ്റ്റ് ആവശ്യമാണ്.',
          accent: 'hover:border-cyan-400/35',
        },
        {
          kicker: '02 · ശിലാലിഖിതം',
          title: 'കൽബരുവു ശിലാലിഖിതങ്ങൾ',
          body: 'ഉഡുപ്പിയിലെയും മംഗളൂരുവിലെയും ചെങ്കല്ല്, കരിങ്കല്ല് ലിഖിതങ്ങൾ രാജകീയ ദാനങ്ങളും ക്ഷേത്രരേഖകളും സൂക്ഷിക്കുന്നു. അക്ഷര വിഭജനത്തിന് മുമ്പ് മൾട്ടി-സ്കെയിൽ ഡെസ്ക്യൂവിംഗ് പ്രധാനമാണ്.',
          accent: 'hover:border-indigo-400/35',
        },
        {
          kicker: '03 · ധ്വനിശാസ്ത്രം',
          title: 'അർദ്ധ-ഉകാരവും സ്വരസാമഞ്ജസ്യവും',
          body: 'തനി തുളു ഭാഷ നീർ (വെള്ളം), ഇൽ (വീട്) എന്നിവയിലെ പദാന്ത്യ അർദ്ധ-ഉകാരത്തെ ഊരു (പട്ടണം) എന്നതിലെ പൂർണ്ണ-ഉകാരത്തിൽ നിന്ന് കൃത്യമായി വേർതിരിക്കുന്നു.',
          accent: 'hover:border-amber-400/35',
        },
      ],
    },
    api: {
      eyebrow: 'ബാക്ക്-എൻഡ് എക്സ്റ്റൻഷൻ കോൺട്രാക്റ്റ്',
      title: 'Python FastAPI അല്ലെങ്കിൽ Flask ബന്ധിപ്പിക്കൽ',
      subtitle:
        'എല്ലാ സ്കാനിംഗ് ലോജിക്കും src/services/scanApi.ts-ലും ScanResponse കോൺട്രാക്റ്റ് src/types/scanner.ts-ലും വേർതിരിച്ചിരിക്കുന്നു. Python സെർവർ തയ്യാറാകുമ്പോൾ fetch() ഉപയോഗിച്ച് ബന്ധിപ്പിക്കാം.',
      frontendHookTitle: 'ഫ്രണ്ട്-എൻഡ് ഹുക്ക് (src/services/scanApi.ts)',
      pythonEndpointTitle: 'Python FastAPI /scan എൻഡ്‌പോയിന്റ്',
      payloadTitle: 'പ്രതീക്ഷിക്കുന്ന ScanResponse JSON രൂപം',
      copy: 'പകർത്തുക',
      copied: 'പകർത്തി',
    },
  },

  tulu: {
    brandTitle: 'ತಿಗಳಾರಿ ಓದುಗೆ',
    nav: {
      scanner: 'ಸ್ಕ್ಯಾನರ್',
      lexicon: 'ಪದೊಕೋಸೊ',
      guide: 'ಲಿಪಿ ಮಾರ್ಗದರ್ಸಿ',
      api: 'API ವಿವರೊ',
    },
    loadSampleFolio: 'ಮಾದರಿ ಪ್ರತಿ ಪಾಡ್ಲೆ',
    translateLabel: 'ಬಾಸೆ',
    footerText: 'ತುಳು–ತಿಗಳಾರಿ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಬೊಕ್ಕ ವೆಬ್ ಓದುಗೆ · ತುಳುನಾಡ್ ತಾರಿದೋಲೆ ಕಾಪು',
    scanner: {
      eyebrow: 'ತುಳುನಾಡ್ ಸಾಸನೊ ಬರವು · ತಿಗಳಾರಿ–ಗ್ರಂತ OCR',
      title: 'ತುಳು–ತಿಗಳಾರಿ ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್ ಬೊಕ್ಕ ವೆಬ್ ಓದುಗೆ',
      subtitle:
        'ತಿಗಳಾರಿ ಅಚ್ಚರೊಲೆನ ಗುಂಪುಲೆನ್, ಮಂಗಳೂರುದ ಲಿಪ್ಯಂತರೊನು ಬೊಕ್ಕ ದನಿ ಉಚ್ಚಾರೊನು ತೆರಿಯೆರೆ ತಾರಿದೋಲೆ ಕೈಬರವು ಅತ್ತ್ಂಡ ಕಲ್ಬರವುದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಲ್ಪುಲೆ ಅತ್ತ್ಂಡ ಕ್ಯಾಮೆರಾಡ್ ದೆಪ್ಪುಲೆ.',
      tokensMatched: 'ಪದೊಕುಲು ತಿಕ್ಕ್‌ದ್ ಉಲ್ಲೊ',
      opticalStage: 'ದೃಸ್ಯ ವೇದಿಕೆ',
      opticalStageSub: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಲ್ಪುಲೆ ಅತ್ತ್ಂಡ ಲೈವ್ ಕ್ಯಾಮೆರಾ ಗಲಸುಲೆ',
      uploadImage: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್',
      liveCamera: 'ಲೈವ್ ಕ್ಯಾಮೆರಾ',
      cancel: 'ಬುಡ್ಲೆ',
      captureFrame: 'ಫೋಟೋ ದೆಪ್ಪುಲೆ',
      retryCamera: 'ಕ್ಯಾಮೆರಾ ಪಿರ ಪುನೆಪುಲೆ',
      cameraUnavailable:
        'ಈ ಬ್ರೌಸರ್‌ಡ್ ಕ್ಯಾಮೆರಾ ನಡಪುಜಿ. ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಲ್ಪುಲೆ ಅತ್ತ್ಂಡ ತಿರ್ತ ಮಾದರಿ ಪ್ರತಿನ್ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ.',
      cameraDenied:
        'ಕ್ಯಾಮೆರಾ ಅನುಮತಿ ತಿಕ್ಕ್‌ದ್ ಇಜ್ಜಿ ಅತ್ತ್ಂಡ ಕ್ಯಾಮೆರಾ ಸಾದನೊ ಇಜ್ಜಿ. ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಲ್ಪುಲೆ ಅತ್ತ್ಂಡ ಮಾದರಿ ಪ್ರತಿ ದೆಪ್ಪುಲೆ.',
      dropPrompt: 'ಕೈಬರವುದ ಫೋಟೋನ್ ಇಡೆಗ್ ಪಾಡ್ಲೆ, ಅತ್ತ್ಂಡ ಫೈಲ್ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ',
      dropSub: 'PNG, JPG ಬೊಕ್ಕ WEBP ತಾರಿದೋಲೆ ಅತ್ತ್ಂಡ ಕಲ್ಬರವು ಸ್ಕ್ಯಾನ್‌ಲೆಗ್ ಬೆರಿಸಾಯೊ ಉಂಡು',
      loadedPrefix: 'ಲೋಡ್ ಆಂಡ್:',
      noManuscript: 'ಒವ್ವೇ ಪ್ರತಿ ಲೋಡ್ ಆದ್ ಇಜ್ಜಿ',
      chooseDifferentFile: 'ಬೇತೆ ಫೈಲ್ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ',
      archivalSpecimens: 'ಬೇಗ ತೂಯೆರೆ ಮಾದರಿ ಪ್ರತಿಲು',
      scanManuscript: 'ಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಮಲ್ಪುಲೆ',
      scanningManuscript: 'ಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಆವೊಂದು ಉಂಡು...',
      pipelineSteps: [
        'ಓರೆ ಸಮೊ ಮಲ್ಪೊಂದು ಉಂಡು...',
        'ಬೈನರೈಸ್ ಆವೊಂದು ಉಂಡು...',
        'ತಿಗಳಾರಿ ಅಚ್ಚರೊಲೆನ್ ಗುರ್ತ ಪತ್ತೊಂದು ಉಂಡು...',
      ],
      errorNoPreview:
        'ದುಂಬು ಒಂಜಿ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಲ್ಪುಲೆ, ಕ್ಯಾಮೆರಾಡ್ ದೆಪ್ಪುಲೆ ಅತ್ತ್ಂಡ ಮಾದರಿ ಪ್ರತಿ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ.',
      errorInvalidFile:
        'ದಯಮಲ್ತ್‌ದ್ ಸರಿಯಾಯಿನ ಫೋಟೋ ಫೈಲ್ (PNG, JPG, ಅತ್ತ್ಂಡ WEBP) ಆಯ್ಕೆ ಮಲ್ಪುಲೆ.',
      errorScanFailed: 'ಪ್ರತಿ ಸ್ಕ್ಯಾನ್ ಮಲ್ಪೆರೆ ಆದ್ ಇಜ್ಜಿ. ಪಿರ ಪುನೆಪುಲೆ.',
      outputStackEyebrow: 'ಸ್ಕ್ಯಾನ್ ಪಲೊ',
      awaitingTitle: 'ಸ್ಕ್ಯಾನ್‌ಗಾದ್ ಕಾತೊಂದು ಉಂಡು',
      awaitingBodyPrefix: 'ಎಡತ್ತ್‌ಡ್ ತಾರಿದೋಲೆ ಅತ್ತ್ಂಡ ಕಲ್ಬರವು ಲೋಡ್ ಮಲ್ತ್‌ದ್',
      awaitingBodySuffix: 'ಒತ್ತುಲೆ.',
      step1Title: '01 · ತಿಗಳಾರಿ ಅಚ್ಚರೊದ ಗುಂಪು',
      step1Desc: 'ಅಪ್ಪಟ ತುಳು ಕನ್ನಡ–ಲಿಪಿ ರೂಪೊದೊಟ್ಟುಗು ತಿಗಳಾರಿ ರೇಕಾಚಿತ್ರೊ ಮಾದರಿ.',
      step2Title: '02 · ಲಿಪ್ಯಂತರೊ ಬೊಕ್ಕ 4–ಬಾಸೆದ ಅರ್ತೊ',
      step2Desc:
        'ISO 15919 ಲಿಪ್ಯಂತರೊ, IPA ಉಚ್ಚಾರೊ ಬೊಕ್ಕ ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ, ಮಲಯಾಳಂ, ತುಳು ಅರ್ತೊಲು.',
      step3Title: '03 · ದನಿ ಓದುಗೆ ಬೊಕ್ಕ ಈಕ್ವಲೈಜರ್',
      step3Desc: 'ಲೈವ್ ತರಂಗ ಅನಿಮೇಷನ್‌ದೊಟ್ಟುಗು ದನಿ ಕೇನೆರೆ ಆಪುಂಡು.',
      detectedTokens: 'ತಿಕ್ಕಿನ ಪದೊಕುಲು',
      transliteration: 'ಲಿಪ್ಯಂತರೊ',
      translationHeading: 'ತುಳು ರೂಪೊ',
      selectLanguageLabel: 'ತರ್ಜುಮೆ ಬಾಸೆನ್ ಆಯ್ಕೆ ಮಲ್ಪುಲೆ',
      phonologicalContext: 'ದನಿಸಾಸ್ತ್ರೊ ವಿವರೊ',
      playAudioPrefix: 'ದನಿ ಕೇನ್ಲೆ',
      playingPrefix: 'ಕೇನೊಂದು ಉಂಡು',
      detectedScriptPlaceholder: 'ತಿಕ್ಕಿನ ಲಿಪಿ ಮಾದರಿ',
      tigalariCodepoints: 'ತಿಗಳಾರಿ ಕೋಡ್‌ಪಾಯಿಂಟ್‌ಲು',
    },
    samples: {
      'palm-leaf': { title: 'ತಾರಿದೋಲೆ ಕೈಬರವು ಪುಟೊ', century: 'ಸು. 18ನೇ ಶತಮಾನೊ' },
      'stone-shasana': { title: 'ಒಡಿಪು ಕಲ್ಬರವು ಸಾಸನೊ', century: 'ಸು. 14ನೇ ಶತಮಾನೊ' },
    },
    wordNotes: {
      'word-nir': {
        lexicalCategory: 'ನಾಮಪದೊ · ಪುದರ್‌ಸಬ್ದೊ',
        usageNote:
          'ಅಪ್ಪಟ ತುಳು ಬರವುಡು ವಿರಾಮೊ ಗುರ್ತೊದೊಟ್ಟುಗು ತೋಜಿಪಾವುನ ಅರ್ದೊವುಕಾರೊಡು ಅಂತ್ಯೊ ಆಪುಂಡು.',
      },
      'word-ill': {
        lexicalCategory: 'ನಾಮಪದೊ · ಪುದರ್‌ಸಬ್ದೊ',
        usageNote:
          'ಪದೊತ ಅಕೇರಿಡ್ ಅರ್ದೊವುಕಾರೊ ಉಪ್ಪುನ ಜೋಡು ಲಕಾರೊ; "ಇಲ್ಲ್" ಪನ್ಪಿನ ಮೂಲ ದ್ರಾವಿಡ ಪದೊನು ಒರಿಪಾವುಂಡು.',
      },
      'word-uru': {
        lexicalCategory: 'ನಾಮಪದೊ · ಪುದರ್‌ಸಬ್ದೊ',
        usageNote:
          'ಸುರುತ ಉದ್ದದ ಉಕಾರೊ ಅಕೇರಿದ ಅಚ್ಚರೊನು ಪೂರ್ತಿ ದುಡಿ ಸುತ್ತುನ -ಉ ಸೊರೊದೊಟ್ಟುಗು ಸಾಮ್ಯೊ ಮಲ್ಪುಂಡು.',
      },
    },
    lexicon: {
      eyebrow: 'ಪದೊಕೋಸೊ · ಅಪ್ಪಟ ತುಳು ಬರವು',
      title: 'ಮಂಗಳೂರು ತುಳು ಮಾದರಿ ಪದೊಕೋಸೊ',
      subtitlePrefix: 'ಪದೊತ ಅಕೇರಿದ ಕುದ್ಯ -ಉ (',
      subtitleTerm: 'ಅರ್ದೊವುಕಾರೊ',
      subtitleSuffix: ') ಬೊಕ್ಕ ಸೊರೊ ಸಾಮ್ಯೊನು ಒರಿಪಾವುನ ದೃಸ್ಯ ಸ್ಕ್ಯಾನರ್‌ದ ಮೂಲ ಪದೊಕುಲು.',
      colIndex: 'ಸಂಕ್ಯೆ',
      colScriptForm: 'ಲಿಪಿ ರೂಪೊ',
      colTransliteration: 'ಲಿಪ್ಯಂತರೊ',
      colIpa: 'IPA',
      colPronunciation: 'ಉಚ್ಚಾರೊ',
      listen: 'ಕೇನ್ಲೆ',
      playing: 'ಕೇನೊಂದು ಉಂಡು',
    },
    guide: {
      eyebrow: 'ಸಾಸನೊದ ಪರಿಚಯೊ',
      title: 'ತುಳು–ತಿಗಳಾರಿ ಕೈಬರವುಲೆನ್ ಓದುನ ಕ್ರಮೊ',
      articles: [
        {
          kicker: '01 · ಮಾದ್ಯಮೊ',
          title: 'ತಾರಿದೋಲೆ ಕೈಬರವುಲು',
          body: 'ಹದ ಮಲ್ತಿನ ತಾರಿದೋಲೆದ ಮಿತ್ತ್ ಕರ್ಬದ ಕಂಟೊಡು ಬರೆದ್, ಕರಿ ಎಣ್ಣೆ ಪೂಜಿದ್ ತಯಾರ್ ಮಲ್ತೊಂದು ಇತ್ತೆರ್. ಇರೆತ ನಾರ್‌ಲೆಡ್ದ್ ತಿಗಳಾರಿ ಅಚ್ಚರೊಲೆನ್ ಬೇತೆ ಮಲ್ಪೆರೆ ಅಡಾಪ್ಟಿವ್ ಕಾಂಟ್ರಾಸ್ಟ್ ಥ್ರೆಶೋಲ್ಡಿಂಗ್ ಬೋಡು.',
          accent: 'hover:border-cyan-400/35',
        },
        {
          kicker: '02 · ಸಾಸನೊ',
          title: 'ಕಲ್ಬರವು ಸಾಸನೊಲು',
          body: 'ಒಡಿಪು ಬೊಕ್ಕ ಕುಡ್ಲಡ್ ತಿಕ್ಕುನ ಕಲ್ಬರವು ಸಾಸನೊಲು ದಾನೊ–ಕೊರುಗೆ ಬೊಕ್ಕ ದೈವ–ದೇಸ್ತಾನೊದ ಬರವುಲೆನ್ ಒರಿಪಾವೊಂದು ಉಲ್ಲೊ. ಅಚ್ಚರೊಲೆನ್ ಬೇತೆ ಮಲ್ಪೆರೆ ದುಂಬು ಓರೆ ಸಮೊ ಮಲ್ಪುನವು ಬಾರೀ ಅಗತ್ಯೊ.',
          accent: 'hover:border-indigo-400/35',
        },
        {
          kicker: '03 · ದನಿಸಾಸ್ತ್ರೊ',
          title: 'ಅರ್ದೊವುಕಾರೊ ಬೊಕ್ಕ ಸೊರೊ ಸಾಮ್ಯೊ',
          body: 'ಅಪ್ಪಟ ತುಳುಟು "ನೀರ್" ಬೊಕ್ಕ "ಇಲ್ಲ್" ಪದೊಕುಲೆನ ಅಕೇರಿದ ಅರ್ದೊವುಕಾರೊನು, "ಊರು" ಪದೊತ ಪೂರ್ತಿ ಉಕಾರೊಡ್ದು ಸ್ಪಷ್ಟವಾದ್ ಬೇತೆ ಮಲ್ಪುಂಡು.',
          accent: 'hover:border-amber-400/35',
        },
      ],
    },
    api: {
      eyebrow: 'ಬ್ಯಾಕ್–ಎಂಡ್ ಸಂಪರ್ಕ ಒಪ್ಪಂದೊ',
      title: 'Python FastAPI ಅತ್ತ್ಂಡ Flask ಸೇರ್ಪಡೆ',
      subtitle:
        'ಮಾತಾ ಸ್ಕ್ಯಾನಿಂಗ್ ಕೋಡ್ src/services/scanApi.ts ಉಳಾಯಿ ಬೊಕ್ಕ ScanResponse ಟೈಪ್ src/types/scanner.ts ಉಳಾಯಿ ಉಂಡು. Python ಸರ್ವರ್ ತಯಾರ್ ಆನಗ fetch() ಕರೆ ಸೇರ್ಪಾಲೆ.',
      frontendHookTitle: 'ಫ್ರಂಟ್–ಎಂಡ್ ಹುಕ್ (src/services/scanApi.ts)',
      pythonEndpointTitle: 'Python FastAPI /scan ಎಂಡ್‌ಪಾಯಿಂಟ್',
      payloadTitle: 'ಬೋಡಾಯಿನ ScanResponse JSON ರೂಪೊ',
      copy: 'ಕಾಪಿ ಮಲ್ಪುಲೆ',
      copied: 'ಕಾಪಿ ಆಂಡ್',
    },
  },
};
