import { AUTO_DETECT } from './languages';

export interface DetectResult {
  code: string;
  confidence: number;
}

export interface TranslationResult {
  translatedText: string;
  detectedSource: string;
}

/**
 * Translates text using Google's public translate endpoint
 * (the same endpoint behind translate.google.com's lightweight API).
 */
export async function translateText(
  text: string,
  source: string,
  target: string,
): Promise<TranslationResult> {
  const sl = source === AUTO_DETECT ? 'auto' : source;
  const url =
    'https://translate.googleapis.com/translate_a/single?client=gtx&format=html' +
    `&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Translation service responded with ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    throw new Error('Unexpected response from the translation service');
  }

  const chunks = (data[0] as unknown[])
    .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
    .join('');

  const detected = Array.isArray(data[2]) && typeof data[2] === 'string' ? data[2] : source;

  if (!chunks.trim()) {
    throw new Error('The translation service returned an empty result');
  }

  return { translatedText: chunks, detectedSource: detected };
}

/**
 * Detects the language of a text sample.
 */
export async function detectLanguage(text: string): Promise<DetectResult> {
  const result = await translateText(text, AUTO_DETECT, 'en');
  return { code: result.detectedSource, confidence: 1 };
}
