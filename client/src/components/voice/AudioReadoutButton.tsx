import React, { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface AudioReadoutProps {
  textToRead: string;
  className?: string;
}

export const AudioReadoutButton: React.FC<AudioReadoutProps> = ({
  textToRead,
  className = ""
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { language, t } = useLanguage();

  const localeMap: Record<string, string> = {
    en: "en-IN",
    hi: "hi-IN",
    gu: "gu-IN",
    mr: "mr-IN",
    ta: "ta-IN"
  };

  const speak = () => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-Speech is not supported in this browser.");
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = localeMap[language] || "en-IN";
    utterance.rate = 0.88; // Slower cadence for clarity

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  return (
    <button
      type="button"
      onClick={speak}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-semibold transition-all border border-amber-200 ${className}`}
    >
      {isPlaying ? <Square className="w-4 h-4 text-red-500 fill-current" /> : <Volume2 className="w-4 h-4" />}
      {isPlaying ? t("stopAudio") : t("listenAudio")}
    </button>
  );
};
