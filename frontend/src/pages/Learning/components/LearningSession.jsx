import { useState } from "react";

import SentenceCard from "./SentenceCard";
import ExampleCard from "./ExampleCard";
import SpeakingResultSheet from "./SpeakingResultSheet";

import { calculateSimilarity } from "../../../utils/speechEvaluation";

function LearningSession({
  sentences,
  mode = "learning",
  onComplete,
  savedSentenceIds = [],
  toggleSave,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isSpeaking, setIsSpeaking] = useState(false);

  const [isPracticing, setIsPracticing] = useState(false);

  const [recognizedText, setRecognizedText] = useState("");

  const [practiceMessage, setPracticeMessage] = useState("");

  const [similarityScore, setSimilarityScore] = useState(null);

  const [isResultOpen, setIsResultOpen] = useState(false);

  const [pronunciationScore, setPronunciationScore] = useState(0);

  const [pronunciationFeedback, setPronunciationFeedback] = useState("");

  const currentSentence = sentences[currentIndex];

  if (!currentSentence) {
    return <div>문장이 없어요.</div>;
  }

  const isSaved = savedSentenceIds.includes(currentSentence.id);

  const isLastSentence = currentIndex === sentences.length - 1;

  const speakText = (text, updateSpeakingState = false) => {
    if (!text) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "ja-JP";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = speechSynthesis.getVoices();

    const femaleVoice = voices.find(
      (voice) => voice.lang === "ja-JP" && voice.name.includes("Kyoko")
    );

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    if (updateSpeakingState) {
      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };
    }

    speechSynthesis.speak(utterance);
  };

  const speak = () => {
    speakText(currentSentence.japanese, true);
  };

  const startPractice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("현재 브라우저에서는 음성 인식을 지원하지 않아요.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsPracticing(true);
      setRecognizedText("");
      setSimilarityScore(null);
      setPracticeMessage("");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();

      const target = currentSentence.japanese;

      const score = calculateSimilarity(transcript, target);

      setRecognizedText(transcript);
      setSimilarityScore(score);
      setPronunciationScore(score);
      setPracticeMessage("");

      if (score >= 95) {
        setPronunciationFeedback(
          "완벽해요!\n원어민처럼 자연스럽게 발음했어요."
        );
      } else if (score >= 80) {
        setPronunciationFeedback(
          "좋아요!\n조금만 더 또렷하게 말하면 더 완벽해져요."
        );
      } else if (score >= 60) {
        setPronunciationFeedback("조금만 더!\n천천히 또박또박 말해보세요.");
      } else {
        setPronunciationFeedback("괜찮아요!\n한 번 더 도전해볼까요?");
      }

      setIsPracticing(false);
      setIsResultOpen(true);
    };

    recognition.onerror = (event) => {
      console.error("음성 인식 오류:", event.error);

      if (event.error === "not-allowed") {
        setPracticeMessage("마이크 권한을 허용해 주세요.");
      } else if (event.error === "no-speech") {
        setPracticeMessage("음성이 들리지 않았어요. 다시 말해 주세요.");
      } else {
        setPracticeMessage("음성 인식 중 오류가 발생했어요.");
      }

      setIsPracticing(false);
    };

    recognition.onend = () => {
      setIsPracticing(false);
    };

    recognition.start();
  };

  const resetPracticeState = () => {
    speechSynthesis.cancel();

    setIsResultOpen(false);
    setRecognizedText("");
    setPracticeMessage("");
    setSimilarityScore(null);
    setPronunciationScore(0);
    setPronunciationFeedback("");
    setIsPracticing(false);
    setIsSpeaking(false);
  };

  const nextSentence = () => {
    if (currentIndex >= sentences.length - 1) {
      return;
    }

    resetPracticeState();
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSentence = () => {
    if (currentIndex <= 0) {
      return;
    }

    resetPracticeState();
    setCurrentIndex((prev) => prev - 1);
  };

  const examples = currentSentence.examples ?? [];

  const speakExample = (text) => {
    speakText(text);
  };

  return (
    <div>
      <SentenceCard
        sentence={currentSentence}
        current={currentIndex + 1}
        total={sentences.length}
        speakSentence={speak}
        startPractice={startPractice}
        isSpeaking={isSpeaking}
        isPracticing={isPracticing}
        mode={mode}
      />

      {practiceMessage && (
        <div className="practice-result">
          {recognizedText && (
            <>
              <p>내가 말한 문장: {recognizedText}</p>

              {similarityScore !== null && <p>정확도: {similarityScore}%</p>}
            </>
          )}

          <p>{practiceMessage}</p>
        </div>
      )}

      <SpeakingResultSheet
        isOpen={isResultOpen}
        score={pronunciationScore}
        recognizedText={recognizedText}
        targetText={currentSentence.japanese}
        feedback={pronunciationFeedback}
        onClose={() => {
          setIsResultOpen(false);
        }}
        onRetry={() => {
          setIsResultOpen(false);
          startPractice();
        }}
        onNext={() => {
          setIsResultOpen(false);

          if (isLastSentence) {
            onComplete?.();
          } else {
            nextSentence();
          }
        }}
      />

      <ExampleCard
        examples={examples}
        speakExample={speakExample}
        prevSentence={prevSentence}
        nextSentence={nextSentence}
        currentIndex={currentIndex}
        isLastSentence={isLastSentence}
        completeLearning={onComplete}
        isSaved={isSaved}
        toggleSave={() => toggleSave(currentSentence.id)}
      />
    </div>
  );
}

export default LearningSession;
