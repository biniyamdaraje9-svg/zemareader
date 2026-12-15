import type { UiLanguage } from '../types';

export function detectScriptLanguage(text: string): 'am' | 'en' {
  const ethiopicMatches = text.match(/[\u1200-\u137F]/g);
  const latinMatches = text.match(/[A-Za-z]/g);
  const ethiopicCount = ethiopicMatches ? ethiopicMatches.length : 0;
  const latinCount = latinMatches ? latinMatches.length : 0;
  if (ethiopicCount === 0 && latinCount === 0) return 'en';
  return ethiopicCount >= latinCount * 0.4 ? 'am' : 'en';
}

export function classifyDocumentLanguage(text: string): 'am' | 'en' | 'mixed' {
  const hasEthiopic = /[\u1200-\u137F]/.test(text);
  const hasLatin = /[A-Za-z]/.test(text);
  if (hasEthiopic && hasLatin) return 'mixed';
  if (hasEthiopic) return 'am';
  return 'en';
}

export function splitIntoParagraphs(text: string): string[] {
  const rawBlocks = text
    .split(/\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  const maxChunkLen = 850;

  for (const block of rawBlocks) {
    if (block.length <= maxChunkLen) {
      chunks.push(block);
      continue;
    }
    // Split overly long blocks on Amharic (።) or English (. ! ?) sentence endings
    const sentences = block.split(/(?<=[።.!?])\s+/);
    let buffer = '';
    for (const sentence of sentences) {
      if (!sentence) continue;
      if ((buffer + ' ' + sentence).trim().length > maxChunkLen && buffer) {
        chunks.push(buffer.trim());
        buffer = sentence;
      } else {
        buffer = buffer ? `${buffer} ${sentence}` : sentence;
      }
    }
    if (buffer.trim()) {
      chunks.push(buffer.trim());
    }
  }

  return chunks;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function mergeWavBuffers(wavBuffers: Uint8Array[]): Blob {
  if (wavBuffers.length === 1) {
    return new Blob([wavBuffers[0] as BlobPart], { type: 'audio/wav' });
  }

  let totalPcmBytes = 0;
  for (const buf of wavBuffers) {
    if (buf.length > 44) {
      totalPcmBytes += buf.length - 44;
    }
  }

  const merged = new Uint8Array(44 + totalPcmBytes);
  merged.set(wavBuffers[0].slice(0, 44), 0);

  const view = new DataView(merged.buffer);
  view.setUint32(4, 36 + totalPcmBytes, true);
  view.setUint32(40, totalPcmBytes, true);

  let offset = 44;
  for (const buf of wavBuffers) {
    if (buf.length > 44) {
      const pcm = buf.slice(44);
      merged.set(pcm, offset);
      offset += pcm.length;
    }
  }

  return new Blob([merged as BlobPart], { type: 'audio/wav' });
}

export function speakUiPrompt(text: string, lang: UiLanguage): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'am' ? 'am-ET' : 'en-US';
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore if speechSynthesis is blocked or unsupported
  }
}
