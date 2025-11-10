import React, { useState, useEffect } from "react";
import "./App.css";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import Tesseract from "tesseract.js";

function App() {
  const [text, setText] = useState("");
  const [fromLang, setFromLang] = useState("en"); // From language
  const [targetLang, setTargetLang] = useState("fr"); // To language
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [showReadOutButton, setShowReadOutButton] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { transcript, listening, resetTranscript } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) setText(transcript);
  }, [transcript]);

  const startListening = () => {
    resetTranscript();
    SpeechRecognition.startListening({ continuous: false, language: fromLang });
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setLoading(true);
    try {
      const res = await Tesseract.recognize(file, "eng", { logger: (m) => console.log(m) });
      setText(res.data.text);
    } catch (err) {
      alert("Error reading image. Try a clear image.");
    }
    setLoading(false);
  };

  const handleTranslate = async () => {
    if (!text) {
      alert("Please enter text, speak, or upload an image first!");
      return;
    }

    setLoading(true);
    setShowReadOutButton(false);

    try {
      const response = await fetch("http://127.0.0.1:8000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, source_lang: fromLang, target_lang: targetLang }),
      });

      const data = await response.json();
      const translated = data.translated_text || "Error in translation";
      setResult(translated);

      if (translated !== "Error in translation") setShowReadOutButton(true);
    } catch (err) {
      setResult("Error in translation");
    }

    setLoading(false);
  };

  const handleReadOut = () => {
    if (!result) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(result);

    const langMap = {
      en: "en-US",
      fr: "fr-FR",
      hi: "hi-IN",
      te: "en-US",
      ta: "en-US",
      ml: "en-US",
      kn: "en-US",
      gu: "en-US",
      mr: "hi-IN",
      bn: "bn-IN",
      ur: "ur-PK",
      de: "de-DE",
      it: "it-IT",
      ru: "ru-RU",
      ja: "ja-JP",
      ko: "ko-KR",
      "zh-cn": "zh-CN",
      ar: "ar-SA",
      es: "es-ES",
    };
    utterance.lang = langMap[targetLang] || "en-US";

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <div className="container">
      <h1>🌐 Automatic Language Translator</h1>

      <div className="language-select">
        <div>
          <label>From:</label>
          <select value={fromLang} onChange={(e) => setFromLang(e.target.value)}>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
            <option value="ml">Malayalam</option>
            <option value="kn">Kannada</option>
            <option value="gu">Gujarati</option>
            <option value="mr">Marathi</option>
            <option value="bn">Bengali</option>
            <option value="ur">Urdu</option>
            <option value="de">German</option>
            <option value="it">Italian</option>
            <option value="ru">Russian</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="zh-cn">Chinese</option>
            <option value="ar">Arabic</option>
            <option value="es">Spanish</option>
          </select>
        </div>

        <div>
          <label>To:</label>
          <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)}>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
            <option value="ml">Malayalam</option>
            <option value="kn">Kannada</option>
            <option value="gu">Gujarati</option>
            <option value="mr">Marathi</option>
            <option value="bn">Bengali</option>
            <option value="ur">Urdu</option>
            <option value="de">German</option>
            <option value="it">Italian</option>
            <option value="ru">Russian</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="zh-cn">Chinese</option>
            <option value="ar">Arabic</option>
            <option value="es">Spanish</option>
          </select>
        </div>
      </div>

      <textarea
        placeholder="Enter text or use voice/image input..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="button-group">
        <button onClick={handleTranslate}>Translate</button>
        <button onClick={startListening}>🎤 Voice Input</button>
        <label className="upload-btn">
          📁 Upload Image
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </label>
      </div>

      {listening && <p className="status">🎧 Listening...</p>}
      {loading && <p className="status">⏳ Processing...</p>}

      <h3>Translated Text:</h3>
      <div className="output">{result}</div>

      {showReadOutButton && (
        <div className="speech-controls">
          {!isSpeaking && <button onClick={handleReadOut}>🔊 Read Out</button>}
          {isSpeaking && <button onClick={handleStop}>⏹ Stop</button>}
        </div>
      )}
    </div>
  );
}

export default App;
