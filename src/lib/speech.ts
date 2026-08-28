// Text-to-speech helper. Uses the browser's SpeechSynthesis API today, but is
// structured so it can be swapped for a professional TTS API later without
// changing call sites (see `speakPhrase`).
export function speakPhrase(text: string, lang: "en-US" | "bn-BD" = "en-US") {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
