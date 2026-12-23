import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Check,
  Loader2,
  RotateCcw,
  ScanLine,
  Square,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import {
  SAMPLE_MANUSCRIPTS,
  getWordTranslations,
  playMockPronunciation,
  scanManuscriptImage,
} from '../services/scanApi';
import { CaptureMode, ScanResponse, ScannedWord, TranslationLanguage } from '../types/scanner';
import { LANGUAGE_OPTIONS, LanguageSelector } from './LanguageSelector';
import { TigalariGlyphSpecimen } from './TigalariGlyphSpecimen';

interface ScannerWorkbenchProps {
  selectedSampleId: string | null;
  onSelectSample: (sampleId: string) => void;
  selectedLanguage: TranslationLanguage;
  onSelectLanguage: (lang: TranslationLanguage) => void;
  externalSampleTrigger: number;
}

const SCAN_PIPELINE_STEPS = [
  'Deskewing...',
  'Binarizing...',
  'Matching Tigalari glyphs...',
];

const EQ_BAR_HEIGHTS = [0.45, 0.85, 0.62, 1.0, 0.72, 0.92, 0.55, 0.88, 0.68, 0.95, 0.58, 0.76];

export const ScannerWorkbench: React.FC<ScannerWorkbenchProps> = ({
  selectedSampleId,
  onSelectSample,
  selectedLanguage,
  onSelectLanguage,
  externalSampleTrigger,
}) => {
  const [captureMode, setCaptureMode] = useState<CaptureMode>('upload');
  const [previewUrl, setPreviewUrl] = useState<string>(SAMPLE_MANUSCRIPTS[0].imageUrl);
  const [imageLabel, setImageLabel] = useState<string>(SAMPLE_MANUSCRIPTS[0].title);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Camera state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Scan & Results state
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResponse | null>(null);
  const [activeWordId, setActiveWordId] = useState<string>('word-nir');

  // Audio state
  const [playingWordId, setPlayingWordId] = useState<string | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);

  // Respond to top-bar "Load Sample Folio" CTA
  useEffect(() => {
    if (externalSampleTrigger > 0) {
      const nextSample = SAMPLE_MANUSCRIPTS[0];
      stopCamera();
      setCaptureMode('upload');
      setPreviewUrl(nextSample.imageUrl);
      setImageLabel(nextSample.title);
      setImageFile(null);
      setScanError(null);
      setScanResult(null);
      onSelectSample(nextSample.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSampleTrigger]);

  // Cycle live status step ticker while scanning
  useEffect(() => {
    if (!isScanning) {
      setScanStepIndex(0);
      return;
    }

    const timer1 = window.setTimeout(() => setScanStepIndex(1), 270);
    const timer2 = window.setTimeout(() => setScanStepIndex(2), 540);
    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, [isScanning]);

  // Cleanup camera and audio on unmount
  useEffect(() => {
    return () => {
      stopCamera();
      if (stopAudioRef.current) {
        stopAudioRef.current();
      }
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'Camera capture is unavailable in this browser context. Upload an image or choose an archival folio below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => { });
        }
      });
    } catch {
      setCameraError(
        'Camera permission was denied or no camera device was found. You can upload an image or pick a specimen folio.'
      );
      setCameraActive(false);
    }
  };

  const handleModeSwitch = (mode: CaptureMode) => {
    setCaptureMode(mode);
    setCameraError(null);
    if (mode === 'upload') {
      stopCamera();
    } else {
      startCamera();
    }
  };

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);

    setPreviewUrl(dataUrl);
    setImageLabel('Captured Camera Frame');
    setImageFile(null);
    setScanResult(null);
    setScanError(null);
    stopCamera();
    setCaptureMode('upload');
  };

  const handleFileSelection = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setScanError('Please select a valid image file (PNG, JPG, or WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        setImageLabel(file.name);
        setImageFile(file);
        setScanResult(null);
        setScanError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      handleFileSelection(droppedFile);
    }
  };

  const handleChooseSample = (sampleId: string) => {
    const sample = SAMPLE_MANUSCRIPTS.find((s) => s.id === sampleId);
    if (!sample) return;
    stopCamera();
    setCaptureMode('upload');
    setPreviewUrl(sample.imageUrl);
    setImageLabel(sample.title);
    setImageFile(null);
    setScanResult(null);
    setScanError(null);
    onSelectSample(sampleId);
  };

  const handleClearPreview = () => {
    setPreviewUrl('');
    setImageLabel('');
    setImageFile(null);
    setScanResult(null);
    setScanError(null);
  };

  const handleRunScan = async () => {
    if (!previewUrl) {
      setScanError('Upload an image, capture a camera frame, or select a sample folio first.');
      return;
    }

    setIsScanning(true);
    setScanStepIndex(0);
    setScanError(null);

    try {
      const response = await scanManuscriptImage(imageFile ?? previewUrl);
      setScanResult(response);
      if (response.words.length > 0) {
        setActiveWordId(response.words[0].id);
      }
    } catch {
      setScanError('Unable to complete manuscript scan. Please retry.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleToggleAudio = (word: ScannedWord) => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
      stopAudioRef.current = null;
    }

    if (playingWordId === word.id) {
      setPlayingWordId(null);
      return;
    }

    setPlayingWordId(word.id);
    stopAudioRef.current = playMockPronunciation(word, () => {
      setPlayingWordId((current) => (current === word.id ? null : current));
    });
  };

  const activeWord: ScannedWord | null =
    scanResult?.words.find((w) => w.id === activeWordId) ?? scanResult?.words[0] ?? null;

  return (
    <div className="space-y-8">
      {/* Sleek Hero Intro + Stylish Translation Language Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-cyan-300/80">
            Coastal Karnataka Epigraphy · Tigalari-Grantha OCR
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white tracking-tight mt-2 [text-wrap:balance]">
            Tulu-Tigalari Smart Scanner & Web Reader
          </h1>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed mt-3">
            Capture or upload palm-leaf manuscripts and laterite stone inscriptions to isolate
            Tigalari script clusters, Mangaluru transliterations, and spoken audio readings.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onSelectLanguage={onSelectLanguage}
            layoutGroupId="scanner-lang-pill"
          />
          {scanResult && (
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-slate-300">
              <span>{scanResult.words.length} tokens matched</span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-300">{scanResult.processingTimeMs} ms</span>
            </div>
          )}
        </div>
      </div>

      {/* Asymmetric Bento-Grid Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Bento Stage (7 cols): Large Interactive Image & Camera Stage */}
        <div className="lg:col-span-7 flex flex-col bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-5 sm:p-6">
          {/* Top Stage Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-white">Optical Stage</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Upload image or stream live camera feed
              </p>
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-black/35 border border-white/10 rounded-xl"
              role="tablist"
              aria-label="Input source mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={captureMode === 'upload'}
                onClick={() => handleModeSwitch('upload')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${captureMode === 'upload'
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Image</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={captureMode === 'camera'}
                onClick={() => handleModeSwitch('camera')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${captureMode === 'camera'
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Live Camera</span>
              </button>
            </div>
          </div>

          {/* Stage Viewport */}
          <div className="mt-5 flex-1 flex flex-col">
            {captureMode === 'camera' ? (
              <div className="flex-1 flex flex-col">
                <div className="relative aspect-video min-h-[300px] w-full rounded-xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center">
                  {cameraError ? (
                    <div className="p-6 text-center max-w-sm">
                      <p className="text-sm text-slate-300 leading-relaxed">{cameraError}</p>
                      <button
                        type="button"
                        onClick={startCamera}
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white/15 text-white border border-white/15 rounded-lg hover:bg-white/25 transition-colors whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retry Camera</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                      />
                      {cameraActive && (
                        <div className="pointer-events-none absolute inset-6 border border-cyan-400/50 rounded-lg shadow-[inset_0_0_25px_rgba(34,211,238,0.12)]" />
                      )}
                    </>
                  )}
                </div>
                <canvas ref={canvasRef} className="hidden" />

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('upload')}
                    className="px-4 py-2.5 text-xs font-medium text-slate-300 border border-white/10 rounded-xl hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={!cameraActive}
                    onClick={handleCaptureFrame}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 rounded-xl hover:bg-cyan-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                  >
                    <Square className="w-4 h-4" />
                    <span>Capture Frame</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                {previewUrl ? (
                  <div className="relative aspect-video min-h-[300px] w-full rounded-xl overflow-hidden bg-black/50 border border-white/10 group">
                    <img
                      src={previewUrl}
                      alt={imageLabel || 'Uploaded Tulu-Tigalari manuscript preview'}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-500 ${isScanning ? 'scale-[1.01] brightness-90' : ''
                        }`}
                    />

                    {/* Live Scanning Overlay: Neon Laser Sweep + Pulsing Corner Brackets + Step Ticker */}
                    <AnimatePresence>
                      {isScanning && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 pointer-events-none"
                        >
                          {/* Subtle darkened scrim */}
                          <div className="absolute inset-0 bg-[#07090e]/35" />

                          {/* Vertical Neon Laser Sweep */}
                          <motion.div
                            initial={{ top: '4%' }}
                            animate={{ top: ['4%', '92%', '4%'] }}
                            transition={{
                              duration: 1.4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="absolute inset-x-0 z-10"
                          >
                            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_24px_5px_rgba(34,211,238,0.85)]" />
                            <div className="h-12 w-full -mt-6 bg-gradient-to-b from-cyan-400/20 via-cyan-400/5 to-transparent" />
                          </motion.div>

                          {/* Pulsing Corner Brackets */}
                          <motion.div
                            animate={{ opacity: [0.45, 1, 0.45], scale: [0.99, 1.01, 0.99] }}
                            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute inset-4"
                          >
                            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-300 rounded-tl-md shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
                            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-300 rounded-tr-md shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
                            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-300 rounded-bl-md shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
                            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-300 rounded-br-md shadow-[0_0_12px_rgba(34,211,238,0.65)]" />
                          </motion.div>

                          {/* Live Status Step Ticker */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#07090e]/85 backdrop-blur-xl border border-cyan-400/40 shadow-[0_0_24px_rgba(34,211,238,0.28)]">
                              <Loader2 className="w-3.5 h-3.5 text-cyan-300 animate-spin shrink-0" />
                              <AnimatePresence mode="wait">
                                <motion.span
                                  key={SCAN_PIPELINE_STEPS[scanStepIndex]}
                                  initial={{ opacity: 0, y: 4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.18 }}
                                  className="text-xs font-mono text-cyan-100 whitespace-nowrap"
                                >
                                  {SCAN_PIPELINE_STEPS[scanStepIndex]}
                                </motion.span>
                              </AnimatePresence>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Glowing Bounding-Box Highlights */}
                    {!isScanning &&
                      scanResult &&
                      scanResult.words.map((word) => {
                        const isFocused = word.id === activeWord?.id;
                        const t = getWordTranslations(word);
                        return (
                          <motion.button
                            key={word.id}
                            type="button"
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                            onClick={() => setActiveWordId(word.id)}
                            style={{
                              left: `${word.boundingBox.x}%`,
                              top: `${word.boundingBox.y}%`,
                              width: `${word.boundingBox.width}%`,
                              height: `${word.boundingBox.height}%`,
                            }}
                            aria-label={`Select detected word ${word.transliteration} (${t.english})`}
                            className={`group/bbox absolute rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-cyan-300 ${isFocused
                              ? 'border-2 border-cyan-300 bg-cyan-400/20 shadow-[0_0_24px_rgba(34,211,238,0.6)]'
                              : 'border border-white/60 bg-white/10 hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                              }`}
                          >
                            <span
                              className={`pointer-events-none absolute -top-6 left-0 px-2 py-0.5 rounded text-[11px] font-mono whitespace-nowrap transition-opacity ${isFocused
                                ? 'opacity-100 bg-cyan-300 text-slate-950 font-semibold shadow-md'
                                : 'opacity-0 group-hover/bbox:opacity-100 bg-[#07090e]/90 text-cyan-200 border border-cyan-400/30'
                                }`}
                            >
                              {word.indexLabel} · {word.transliteration} · {t[selectedLanguage]}
                            </span>
                          </motion.button>
                        );
                      })}

                    {!isScanning && (
                      <button
                        type="button"
                        onClick={handleClearPreview}
                        aria-label="Clear manuscript preview"
                        className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-[#07090e]/80 backdrop-blur-md text-slate-200 border border-white/15 flex items-center justify-center hover:bg-[#07090e] hover:border-white/30 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={`aspect-video min-h-[300px] w-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${isDragging
                      ? 'border-cyan-400 bg-cyan-400/10 shadow-[inset_0_0_32px_rgba(34,211,238,0.12)]'
                      : 'border-white/15 bg-black/25 hover:border-white/30 hover:bg-white/[0.03]'
                      }`}
                  >
                    <Upload className="w-7 h-7 text-cyan-300 mb-3" />
                    <p className="text-sm font-medium text-white">
                      Drop a manuscript photograph here, or browse files
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Supports PNG, JPG, and WEBP palm-leaf or stone inscription scans
                    </p>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleFileSelection(file);
                    }
                    e.target.value = '';
                  }}
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="truncate max-w-[280px]">
                    {imageLabel ? `Loaded: ${imageLabel}` : 'No manuscript loaded'}
                  </span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="font-medium text-cyan-300 hover:text-cyan-200 hover:underline whitespace-nowrap shrink-0"
                  >
                    Choose different file
                  </button>
                </div>
              </div>
            )}

            {/* Quick Specimen Presets */}
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-xs font-medium text-slate-400 mb-2.5">
                Archival Specimens for Quick Testing
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAMPLE_MANUSCRIPTS.map((sample) => {
                  const isSelected =
                    previewUrl === sample.imageUrl || selectedSampleId === sample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleChooseSample(sample.id)}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${isSelected
                        ? 'border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_20px_rgba(34,211,238,0.12)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                    >
                      <img
                        src={sample.imageUrl}
                        alt={sample.title}
                        referrerPolicy="no-referrer"
                        className="w-14 h-10 rounded-lg object-cover shrink-0 border border-white/15"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">{sample.title}</p>
                        <p className="text-[11px] text-slate-400 truncate">{sample.century}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {scanError && (
              <p className="mt-4 text-xs text-amber-200 bg-amber-500/10 border border-amber-400/30 rounded-xl px-3.5 py-2.5">
                {scanError}
              </p>
            )}

            {/* Primary Scan Action */}
            <div className="mt-5">
              <motion.button
                type="button"
                whileHover={{ scale: isScanning || !previewUrl || captureMode === 'camera' ? 1 : 1.005 }}
                whileTap={{ scale: isScanning || !previewUrl || captureMode === 'camera' ? 1 : 0.99 }}
                onClick={handleRunScan}
                disabled={isScanning || !previewUrl || captureMode === 'camera'}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-300 via-cyan-200 to-amber-200 rounded-xl shadow-[0_0_28px_rgba(34,211,238,0.28)] hover:shadow-[0_0_34px_rgba(34,211,238,0.45)] disabled:opacity-40 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Scanning Manuscript...</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="w-4 h-4" />
                    <span>Scan Manuscript</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Right Bento Stack (5 cols): Stacked Translucent Result & Audio Cards */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {!scanResult || !activeWord ? (
            <div className="flex-1 flex flex-col justify-between bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-6">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-slate-400">
                  Optical Output Stack
                </p>
                <h2 className="font-serif text-2xl font-semibold text-white mt-1">
                  Awaiting Manuscript Scan
                </h2>
                <p className="text-sm text-slate-300/85 leading-relaxed mt-3">
                  Load a palm-leaf folio or stone inscription on the left and trigger{' '}
                  <span className="text-cyan-300 font-medium">Scan Manuscript</span> to illuminate
                  word regions, script glyphs, and spoken audio playback.
                </p>
              </div>

              <div className="space-y-3 mt-8">
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="text-xs font-semibold text-cyan-200">01 · Tigalari Glyph Cluster</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Vector script specimen paired with Nēro Tuḷu Kannada-script orthography.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="text-xs font-semibold text-indigo-200">
                    02 · Transliteration & 4-Language Gloss
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    ISO 15919 diacritics, IPA pronunciation, and English, Kannada, Malayalam & Tulu
                    translations.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="text-xs font-semibold text-amber-200">
                    03 · Acoustic Reader & Equalizer
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Interactive audio playback with live frequency bar animation.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Stacked Card 1: Staggered Spring Detected Word Cards */}
              <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-medium tracking-wider uppercase text-slate-400">
                    Detected Tokens
                  </span>
                  <span className="text-xs font-mono text-cyan-300/90">
                    {scanResult.variant.split('(')[0].trim()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {scanResult.words.map((word, index) => {
                    const isActive = word.id === activeWord.id;
                    const t = getWordTranslations(word);
                    const activeLangMeta =
                      LANGUAGE_OPTIONS.find((opt) => opt.id === selectedLanguage) ??
                      LANGUAGE_OPTIONS[0];
                    return (
                      <motion.button
                        key={word.id}
                        type="button"
                        initial={{ opacity: 0, y: 14, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 24,
                          delay: index * 0.08,
                        }}
                        whileHover={{ y: -2 }}
                        onClick={() => setActiveWordId(word.id)}
                        className={`p-3 rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                          isActive
                            ? 'bg-cyan-400/15 border-cyan-300/60 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                            : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
                          <span>{word.indexLabel}</span>
                          <span className={isActive ? 'text-cyan-300' : 'text-slate-500'}>
                            {Math.round(word.confidence * 100)}%
                          </span>
                        </div>
                        <p className="font-serif text-xl font-semibold text-white mt-1 truncate">
                          {word.transliteration}
                        </p>
                        <p
                          className={`text-sm font-medium mt-0.5 truncate ${activeLangMeta.activeText} ${
                            selectedLanguage === 'english' ? 'capitalize' : ''
                          }`}
                          style={
                            activeLangMeta.scriptFont
                              ? { fontFamily: 'var(--font-script)' }
                              : undefined
                          }
                        >
                          {t[selectedLanguage]}
                        </p>
                        <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] leading-tight text-slate-400">
                          <span className={`truncate capitalize ${selectedLanguage === 'english' ? 'text-amber-200 font-semibold' : ''}`}>
                            EN: {t.english}
                          </span>
                          <span className={`truncate ${selectedLanguage === 'kannada' ? 'text-cyan-200 font-semibold' : ''}`}>
                            KN: {t.kannada}
                          </span>
                          <span className={`truncate ${selectedLanguage === 'malayalam' ? 'text-indigo-200 font-semibold' : ''}`}>
                            ML: {t.malayalam}
                          </span>
                          <span className={`truncate ${selectedLanguage === 'tulu' ? 'text-emerald-200 font-semibold' : ''}`}>
                            TUL: {t.tulu}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Stacked Card 2: Script Placeholder, Transliteration & Meaning */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.14 }}
                className="flex-1 bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-colors shadow-2xl rounded-2xl p-5 sm:p-6"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWord.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <TigalariGlyphSpecimen
                      wordId={activeWord.id}
                      kannadaOrthography={activeWord.kannadaOrthography}
                      transliteration={activeWord.transliteration}
                      codepoints={activeWord.tigalariCodepoints}
                    />

                    <div className="mt-5 pb-5 border-b border-white/10 space-y-4">
                      {(() => {
                        const t = getWordTranslations(activeWord);
                        const activeLangMeta =
                          LANGUAGE_OPTIONS.find((opt) => opt.id === selectedLanguage) ??
                          LANGUAGE_OPTIONS[0];
                        return (
                          <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                              <div>
                                <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                                  Transliteration
                                </p>
                                <p className="font-serif text-4xl font-semibold text-white mt-1">
                                  {activeWord.transliteration}
                                </p>
                                <p className="text-xs font-mono text-cyan-300/90 mt-1">
                                  IPA {activeWord.ipa}
                                </p>
                              </div>

                              <div>
                                <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                                  {activeLangMeta.label} Translation
                                </p>
                                <AnimatePresence mode="wait">
                                  <motion.p
                                    key={`${activeWord.id}-${selectedLanguage}`}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.16 }}
                                    className={`text-3xl sm:text-4xl font-semibold mt-1 ${activeLangMeta.activeText} ${
                                      selectedLanguage === 'english' ? 'font-serif capitalize' : ''
                                    }`}
                                    style={
                                      activeLangMeta.scriptFont
                                        ? { fontFamily: 'var(--font-script)' }
                                        : undefined
                                    }
                                  >
                                    {t[selectedLanguage]}
                                  </motion.p>
                                </AnimatePresence>
                                <p className="text-xs text-slate-400 mt-1">
                                  {activeWord.lexicalCategory}
                                </p>
                              </div>
                            </div>

                            {/* Interactive 4-Language Selector Grid */}
                            <div>
                              <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400 mb-2">
                                Select Translation Language
                              </p>
                              <div className="grid grid-cols-2 gap-2.5">
                                {LANGUAGE_OPTIONS.map((opt) => {
                                  const isLangActive = selectedLanguage === opt.id;
                                  return (
                                    <motion.button
                                      key={opt.id}
                                      type="button"
                                      whileHover={{ y: -1 }}
                                      whileTap={{ scale: 0.98 }}
                                      onClick={() => onSelectLanguage(opt.id)}
                                      className={`px-3.5 py-2.5 rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                                        isLangActive
                                          ? opt.activeBg
                                          : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]'
                                      }`}
                                    >
                                      <div className="flex items-center justify-between">
                                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                                          {opt.label} · {opt.nativeLabel}
                                        </p>
                                        {isLangActive && (
                                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                                        )}
                                      </div>
                                      <p
                                        className={`text-lg font-semibold mt-0.5 ${opt.activeText} ${
                                          opt.id === 'english' ? 'capitalize' : ''
                                        }`}
                                        style={
                                          opt.scriptFont
                                            ? { fontFamily: 'var(--font-script)' }
                                            : undefined
                                        }
                                      >
                                        {t[opt.id]}
                                      </p>
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-medium text-slate-400">Phonological Context</p>
                      <p className="text-sm text-slate-300 leading-relaxed mt-1">
                        {activeWord.usageNote}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Stacked Card 3: Dedicated Audio Playback + Animated CSS Bar Equalizer */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26, delay: 0.22 }}
                className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 hover:border-cyan-400/30 transition-colors shadow-2xl rounded-2xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleToggleAudio(activeWord)}
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-300 ${playingWordId === activeWord.id
                      ? 'bg-amber-300 text-slate-950 shadow-[0_0_24px_rgba(251,191,36,0.4)]'
                      : 'bg-white/10 text-white border border-white/15 hover:bg-white/20'
                      }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>
                      {playingWordId === activeWord.id
                        ? `Playing "${activeWord.transliteration}"`
                        : `Play Audio · "${activeWord.transliteration}"`}
                    </span>
                  </button>

                  {/* Animated CSS Bar Equalizer */}
                  <div className="flex items-center gap-3">
                    <div
                      className="flex items-end gap-1 h-7 px-2"
                      aria-hidden="true"
                    >
                      {EQ_BAR_HEIGHTS.map((heightScale, idx) => {
                        const isPlaying = playingWordId === activeWord.id;
                        return (
                          <span
                            key={idx}
                            style={{
                              height: `${Math.round(heightScale * 24)}px`,
                              animationDelay: `${idx * 65}ms`,
                              transform: isPlaying ? undefined : 'scaleY(0.28)',
                            }}
                            className={`w-1 rounded-full transition-colors duration-200 ${isPlaying
                              ? 'eq-bar-active bg-gradient-to-t from-cyan-400 to-amber-300'
                              : 'bg-white/25'
                              }`}
                          />
                        );
                      })}
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300">
                        <Check className="w-3 h-3" />
                        <span>/scan</span>
                      </span>
                      <p className="text-[11px] font-mono tabular-nums text-slate-400">
                        0:{Math.round(activeWord.audioDurationSec).toString().padStart(2, '0')}s
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
