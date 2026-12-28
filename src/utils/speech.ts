export function isFrenchSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakFrench(text: string): void {
  if (!isFrenchSpeechSupported() || !text.trim()) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.92;

    const voices = window.speechSynthesis.getVoices();
    const frenchVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
    if (frenchVoice) {
      utterance.voice = frenchVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Tarayıcı ses sentezi desteklemiyorsa sessizce yoksay
  }
}
