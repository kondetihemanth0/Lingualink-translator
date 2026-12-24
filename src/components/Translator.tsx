import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Copy,
  Download,
  Languages,
  Loader2,
  Mic,
  MicOff,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { AUTO_DETECT, LANGUAGES, languageName } from '../lib/languages';
import { translateText } from '../lib/translate';
import { saveTranslation } from '../lib/supabase';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { ThankYouBanner } from './ThankYouBanner';
import type { TranslationRow } from '../lib/supabase';

const MAX_CHARS = 5000;

const THANKS: { [code: string]: string } = {
  en: 'Thank you for translating with us!',
  es: '¡Gracias por traducir con nosotros!',
  fr: 'Merci de traduire avec nous !',
  de: 'Danke, dass Sie mit uns übersetzen!',
  hi: 'हमारे साथ अनुवाद करने के लिए धन्यवाद!',
  ar: 'شكرًا لترجمتك معنا!',
  pt: 'Obrigado por traduzir conosco!',
  zh: '感谢您与我们一同翻译！',
  ja: '一緒に翻訳していただきありがとうございます！',
  ko: '저희와 함께 번역해 주셔서 감사합니다!',
  ru: 'Спасибо, что переводите с нами!',
  it: 'Grazie per aver tradotto con noi!',
  sw: 'Asante kwa kutafsiri nasi!',
  ta: 'எங்களுடன் மொழிபெயர்த்ததற்கு நன்றி!',
  ur: 'ہمارے ساتھ ترجمہ کرنے کا شکریہ!',
  bn: 'আমাদের সাথে অনুবাদ করার জন্য ধন্যবাদ!',
  id: 'Terima kasih telah menerjemahkan bersama kami!',
  tr: 'Bizimle çevirdiğiniz için teşekkürler!',
  vi: 'Cảm ơn bạn đã dịch cùng chúng tôi!',
  fa: 'از اینکه با ما ترجمه کردید، سپاسگزاریم!',
};

function thanksFor(code: string): string {
  return THANKS[code] ?? THANKS.en;
}

function speak(text: string, lang: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

export function Translator({
  onTranslated,
}: {
  onTranslated: (row: TranslationRow) => void;
}) {
  const [source, setSource] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [sourceLang, setSourceLang] = useState(AUTO_DETECT);
  const [targetLang, setTargetLang] = useState('es');
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showThanks, setShowThanks] = useState(false);
  const [copied, setCopied] = useState(false);
  const lastUtteredRef = useRef('');
  const inputModeRef = useRef<'text' | 'voice'>('text');

  const handleTranscript = useCallback((text: string) => {
    inputModeRef.current = 'voice';
    setSource((prev) => (prev ? `${prev} ${text}` : text));
  }, []);

  const speech = useSpeechRecognition(handleTranscript);
  const sourceLangForMic = sourceLang === AUTO_DETECT ? 'en' : sourceLang;

  const canTranslate = source.trim().length > 0 && !translating;

  const swapLanguages = () => {
    if (sourceLang === AUTO_DETECT) return;
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (result) {
      setSource(result);
      setResult(source);
    }
  };

  const handleTranslate = async () => {
    if (!canTranslate) return;
    setTranslating(true);
    setError(null);
    setShowThanks(false);

    try {
      const { translatedText, detectedSource } = await translateText(
        source.trim(),
        sourceLang,
        targetLang,
      );
      setResult(translatedText);

      const effectiveSource = sourceLang === AUTO_DETECT ? detectedSource : sourceLang;

      try {
        const row = await saveTranslation({
          sourceText: source.trim(),
          translatedText,
          sourceLanguage: effectiveSource,
          targetLanguage: targetLang,
          inputMode: inputModeRef.current,
        });
        onTranslated(row);
      } catch {
        // Translation still succeeded; saving to history is best-effort.
      }

      lastUtteredRef.current = translatedText;
      setShowThanks(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Translation failed: ${err.message}. Please check your connection and try again.`
          : 'Translation failed. Please try again.',
      );
    } finally {
      setTranslating(false);
    }
  };

  useEffect(() => {
    if (speech.error) setError(speech.error);
  }, [speech.error]);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError('Could not copy to the clipboard.');
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lingualink-translation.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="Translator">
      <div className="translator-card">
        <div className="lang-row">
          <div className="lang-select">
            <label htmlFor="source-lang">From</label>
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
            >
              <option value={AUTO_DETECT}>Detect language</option>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} — {l.native}
                </option>
              ))}
            </select>
          </div>

          <button
            className="swap-btn"
            onClick={swapLanguages}
            disabled={sourceLang === AUTO_DETECT}
            aria-label="Swap languages"
            title={sourceLang === AUTO_DETECT ? 'Swap is unavailable while detecting' : 'Swap languages'}
          >
            <ArrowRightLeft size={18} />
          </button>

          <div className="lang-select">
            <label htmlFor="target-lang">To</label>
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} — {l.native}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="panels">
          <div className="panel">
            <div className="panel-head">
              <span className="panel-label">
                {sourceLang === AUTO_DETECT ? 'Text (auto-detected)' : languageName(sourceLang)}
              </span>
              <span className="char-count">
                {source.length} / {MAX_CHARS}
              </span>
            </div>

            <textarea
              className="source-input"
              value={source}
              maxLength={MAX_CHARS}
              placeholder="Type or dictate the text you want to translate…"
              onChange={(e) => {
                inputModeRef.current = 'text';
                setSource(e.target.value);
              }}
            />

            <div className="panel-footer">
              <div className="mic-wrap">
                {speech.supported ? (
                  <>
                    <button
                      className={`mic-btn ${speech.listening ? 'recording' : ''}`}
                      onClick={() =>
                        speech.listening
                          ? speech.stop()
                          : speech.start(sourceLangForMic)
                      }
                      aria-label={speech.listening ? 'Stop recording' : 'Start voice input'}
                    >
                      {speech.listening ? <Square size={17} /> : <Mic size={19} />}
                    </button>
                    <span className="mic-status">
                      {speech.listening
                        ? 'Listening… speak now'
                        : 'Tap the mic and speak in your language'}
                    </span>
                  </>
                ) : (
                  <>
                    <button className="mic-btn" disabled>
                      <MicOff size={19} />
                    </button>
                    <span className="mic-unsupported">
                      Voice input isn&rsquo;t supported in this browser. Chrome or Edge recommended.
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <span className="panel-label">{languageName(targetLang)}</span>
              {translating && (
                <span className="panel-label" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                  <Loader2 size={13} className="spin" /> Translating…
                </span>
              )}
            </div>

            {result ? (
              <p className="result-text">{result}</p>
            ) : (
              <div className="result-placeholder">
                <div>
                  <Languages size={28} style={{ margin: '0 auto 8px', display: 'block' }} />
                  Your translation will appear here.
                </div>
              </div>
            )}

            <div className="result-actions">
              <button
                className="icon-btn"
                onClick={() => speak(result ?? '', targetLang)}
                disabled={!result}
                aria-label="Listen to translation"
              >
                <Volume2 size={15} /> Listen
              </button>
              <button className="icon-btn" onClick={handleCopy} disabled={!result}>
                <Copy size={15} /> {copied ? 'Copied!' : 'Copy'}
              </button>
              <button className="icon-btn" onClick={handleDownload} disabled={!result}>
                <Download size={15} /> Save
              </button>
            </div>
          </div>
        </div>

        <div className="translate-bar">
          <button className="translate-btn" onClick={handleTranslate} disabled={!canTranslate}>
            {translating ? <Loader2 size={18} className="spin" /> : <Languages size={18} />}
            {translating ? 'Translating…' : 'Translate Now'}
          </button>
        </div>
      </div>

      {showThanks && <ThankYouBanner onClose={() => setShowThanks(false)} />}

      {error && !speech.listening && (
        <div className="error-banner" role="alert">
          <X size={18} aria-hidden="true" />
          <span>{error}</span>
          <button className="close" style={{ marginLeft: 'auto' }} onClick={() => setError(null)} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}

      {result && (
        <p className="detect-note" style={{ justifyContent: 'center', display: 'flex', marginTop: 16 }}>
          <Languages size={14} />
          {thanksFor(targetLang)}
        </p>
      )}
    </section>
  );
}
