export type CaptureMode = 'upload' | 'camera';

export type TranslationLanguage = 'english' | 'kannada' | 'malayalam' | 'tulu';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WordTranslations {
  english: string;
  kannada: string;
  malayalam: string;
  tulu: string;
}

export interface ScannedWord {
  id: string;
  indexLabel: string;
  detectedScriptLabel: string;
  tigalariCodepoints: string;
  kannadaOrthography: string;
  transliteration: string;
  ipa: string;
  englishMeaning: string;
  translations?: WordTranslations;
  lexicalCategory: string;
  usageNote: string;
  confidence: number;
  audioDurationSec: number;
  audioUrl: string;
  boundingBox: BoundingBox;
}

export interface ScanResponse {
  status: 'success';
  scriptFamily: string;
  variant: string;
  processingTimeMs: number;
  words: ScannedWord[];
}

export interface SampleManuscript {
  id: string;
  title: string;
  subtitle: string;
  medium: string;
  century: string;
  imageUrl: string;
}
