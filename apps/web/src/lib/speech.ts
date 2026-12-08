/** Fala um texto com a voz do navegador. Na fase 3, troca por áudio TTS gerado no build. */
export function speak(text: string, lang: string, rate = 0.9) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch {
    /* sem suporte a voz */
  }
}
