import { base64ToUint8Array, detectScriptLanguage } from '../utils/speechUtils';
import type { SpeechLanguage, SpeechTone, VoiceName } from '../types';

export interface BilingualSegment {
  text: string;
  language: 'am' | 'en';
}

const ETHIOPIC_CHAR_REGEX = /[\u1200-\u137F]/;
const LATIN_CHAR_REGEX = /[A-Za-z]/;

export function detectOnScreenLanguage(text: string): 'am' | 'en' | 'mixed' {
  const hasEthiopic = ETHIOPIC_CHAR_REGEX.test(text);
  const hasLatin = LATIN_CHAR_REGEX.test(text);
  if (hasEthiopic && hasLatin) return 'mixed';
  if (hasEthiopic) return 'am';
  return 'en';
}

export function normalizeTextForSpeech(text: string, language: 'am' | 'en'): string {
  let cleaned = text.replace(/\u1361/g, ' ').replace(/\s+/g, ' ').trim();
  if (language === 'am') {
    // Ensure clean pause spacing after Ethiopic punctuation
    cleaned = cleaned.replace(/([።፣፤])([^\s])/g, '$1 $2');
  }
  return cleaned;
}

/**
 * Splits a paragraph containing both Amharic (Ge'ez) and English (Latin) scripts
 * into ordered language-specific segments so each segment is pronounced
 * with its native phonological profile.
 */
export function segmentBilingualText(
  text: string,
  preferredLanguage: SpeechLanguage
): BilingualSegment[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  if (preferredLanguage === 'am' || preferredLanguage === 'en') {
    return [
      {
        text: normalizeTextForSpeech(trimmed, preferredLanguage),
        language: preferredLanguage,
      },
    ];
  }

  const detected = detectOnScreenLanguage(trimmed);
  if (detected !== 'mixed') {
    return [
      {
        text: normalizeTextForSpeech(trimmed, detected),
        language: detected,
      },
    ];
  }

  // Tokenize by whitespace while grouping contiguous runs of the same script
  const tokens = trimmed.split(/(\s+)/);
  const segments: BilingualSegment[] = [];
  let currentLang: 'am' | 'en' = detectScriptLanguage(trimmed);
  let buffer = '';

  for (const token of tokens) {
    if (!token) continue;
    const hasEth = ETHIOPIC_CHAR_REGEX.test(token);
    const hasLat = LATIN_CHAR_REGEX.test(token);

    let tokenLang: 'am' | 'en' | null = null;
    if (hasEth && !hasLat) tokenLang = 'am';
    else if (hasLat && !hasEth) tokenLang = 'en';
    else if (hasEth && hasLat) tokenLang = detectScriptLanguage(token);

    if (tokenLang && tokenLang !== currentLang && buffer.trim()) {
      segments.push({
        text: normalizeTextForSpeech(buffer, currentLang),
        language: currentLang,
      });
      buffer = token;
      currentLang = tokenLang;
    } else {
      buffer += token;
      if (tokenLang) currentLang = tokenLang;
    }
  }

  if (buffer.trim()) {
    segments.push({
      text: normalizeTextForSpeech(buffer, currentLang),
      language: currentLang,
    });
  }

  return segments.filter((seg) => seg.text.length > 0);
}

/**
 * Extracts readable on-screen content from a DOM container (e.g. <main>)
 * in visual reading order, skipping hidden elements and screen-reader-only live regions.
 */
export function extractVisibleScreenParagraphs(container: HTMLElement | null): string[] {
  if (!container) return [];
  const selectors = 'h1, h2, h3, p, textarea, label, button[aria-current="step"]';
  const nodes = Array.from(container.querySelectorAll<HTMLElement>(selectors));
  const collected: string[] = [];
  const seen = new Set<string>();

  for (const node of nodes) {
    if (node.closest('[aria-hidden="true"]') || node.classList.contains('sr-only')) {
      continue;
    }
    let text = '';
    if (node instanceof HTMLTextAreaElement) {
      text = node.value.trim();
    } else {
      text = (node.innerText || node.textContent || '').trim();
    }
    if (!text || text.length < 2) continue;
    // Skip duplicate nested paragraph text
    if (seen.has(text)) continue;
    seen.add(text);
    collected.push(text);
  }

  return collected;
}

export async function synthesizeSegmentAudio(params: {
  segment: BilingualSegment;
  voiceName: VoiceName;
  tone: SpeechTone;
}): Promise<{ base64: string; bytes: Uint8Array }> {
  const response = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: params.segment.text,
      language: params.segment.language,
      voiceName: params.voiceName,
      tone: params.tone,
    }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Speech generation failed.');
  }
  if (!data.audioBase64) {
    throw new Error('No audio returned by speech service.');
  }
  const base64 = data.audioBase64 as string;
  return {
    base64,
    bytes: base64ToUint8Array(base64),
  };
}
