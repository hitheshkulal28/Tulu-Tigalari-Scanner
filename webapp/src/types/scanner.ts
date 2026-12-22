export type CaptureMode = 'upload' | 'camera';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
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
