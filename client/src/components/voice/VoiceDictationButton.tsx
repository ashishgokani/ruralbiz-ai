import React, { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface VoiceDictationProps {
  onSpeechResult: (text: string) => void;
  className?: string;
}

export const VoiceDictationButton: React.FC<VoiceDictationProps> = ({
  onSpeechResult,
  className = ""
}) => {
  const [isListening, setIsListening] = useState(false);
  const { language } = useLanguage();

  // Map app language code to Web Speech BCP 47 locale codes
  const localeMap: Record<string, string> = {
    en: "en-IN",
    hi: "hi-IN",
    gu: "gu-IN",
    mr: "mr-IN",
    ta: "ta-IN"
  };

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Voice input is not supported in this browser. Please use Google Chrome.");
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = localeMap[language] || "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        onSpeechResult(transcript);
      }
    };

    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      className={`px-2 py-1.5 rounded-lg transition-all flex items-center justify-center gap-1 select-none ${
        isListening
          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 border border-emerald-500"
          : "text-slate-400 hover:text-emerald-700 hover:bg-slate-100/80"
      } ${className}`}
      title={isListening ? "Listening... Speak now" : "Speak to type"}
    >
      {isListening ? (
        <span className="flex items-center gap-1 px-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" style={{ animationDelay: "0ms" }}></span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" style={{ animationDelay: "150ms" }}></span>
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" style={{ animationDelay: "300ms" }}></span>
        </span>
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </button>
  );
};

