import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  SpeakerHigh,
  CheckCircle,
  Microphone,
  Stop,
} from "@phosphor-icons/react";

import Header from "./components/Header/Header";
import BottomNav from "../Home/components/BottomNav/BottomNav";
import { getLearningStats } from "../../services/learningService";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";
import { getConversationDetail } from "../../services/conversationService";
import conversationmoko from "./assets/conversationmoko.svg";

import "./ConversationPractice.css";

function ConversationPractice() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [scenario, setScenario] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [stats, setStats] = useState(null);

  const {
    isSupported,
    isListening,
    transcript,
    error: recognitionError,
    startListening,
    stopListening,
    resetRecognition,
  } = useSpeechRecognition();

  // 회화 상세 데이터 조회
  useEffect(() => {
    const loadConversation = async () => {
      setLoading(true);
      setError(false);
      setCurrentStep(0);
      setCompleted(false);

      try {
        const result = await getConversationDetail(id);
        setScenario(result);
      } catch (error) {
        console.error("회화 상세 조회 실패:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadConversation();

    return () => {
      window.speechSynthesis?.cancel();
    };
  }, [id]);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getLearningStats();
        setStats(result.data);
      } catch (error) {
        console.error("학습 통계 조회 실패:", error);
      }
    };

    loadStats();
  }, []);

  const dialogues = scenario?.dialogues ?? [];
  const currentDialogue = dialogues[currentStep];
  const isUser = currentDialogue?.speaker === "USER";

  const normalizeText = (text) => {
    return (text ?? "")
      .normalize("NFKC")
      .replace(/[\s\p{P}]/gu, "")
      .trim();
  };

  const isCorrect =
    transcript !== "" &&
    (normalizeText(transcript) === normalizeText(currentDialogue?.japanese) ||
      normalizeText(transcript) === normalizeText(currentDialogue?.reading));

  // 일본어 음성 재생
  const speakJapanese = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("음성 재생을 지원하지 않는 브라우저예요.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "ja-JP";
    utterance.rate = 0.85;

    const voices = window.speechSynthesis.getVoices();

    const japaneseVoice =
      voices.find((voice) => voice.name === "Kyoko") ||
      voices.find((voice) => voice.lang === "ja-JP");

    if (japaneseVoice) {
      utterance.voice = japaneseVoice;
    }

    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    window.speechSynthesis?.cancel();
    resetRecognition();

    if (currentStep < dialogues.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    window.speechSynthesis?.cancel();
    resetRecognition();

    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  if (loading) {
    return <div>회화를 불러오고 있어요!</div>;
  }

  if (error || !scenario || dialogues.length === 0) {
    return (
      <div>
        <p>연습할 회화를 불러오지 못했어요.</p>
        <button onClick={() => navigate(-1)}>돌아가기</button>
      </div>
    );
  }

  return (
    <main className="home review-page">
      <div className="app review practice-page">
        <Header streak={stats?.streak ?? 0} />
        <header className="practice-header">
          <h2>{scenario.title}</h2>

          <span>
            {completed ? dialogues.length : currentStep + 1}/{dialogues.length}
          </span>
        </header>

        {/* 진행률 */}
        <div className="practice-progress">
          {dialogues.map((item, index) => (
            <div
              key={item.id}
              className={
                completed || index <= currentStep
                  ? "practice-progress-item active"
                  : "practice-progress-item"
              }
            />
          ))}
        </div>

        {completed ? (
          <section className="practice-complete">
            <img src={conversationmoko} alt="모코" />

            <CheckCircle size={40} />

            <h2>회화 연습 완료!</h2>

            <p>오늘도 일본어 실력이 한 걸음 성장했어요!</p>

            <button
              className="practice-next"
              onClick={() => navigate("/conversation")}
            >
              회화 홈으로
            </button>
          </section>
        ) : (
          <>
            {/* 모코 캐릭터 */}
            <section className="practice-character">
              {/* <img src={conversationmoko} alt="모코" /> */}

              <div className="practice-character-speech">
                {isUser ? "頑張って！" : "聞いてみよう！"}
              </div>
            </section>

            {/* 현재 대화 */}
            <section
              className={`practice-dialogue ${isUser ? "user" : "partner"}`}
            >
              <div className="practice-dialogue-header">
                <span>{isUser ? "나의 차례예요!" : "모코의 차례"}</span>

                <button onClick={() => speakJapanese(currentDialogue.japanese)}>
                  <SpeakerHigh size={25} />
                </button>
              </div>

              <h2>{currentDialogue.japanese}</h2>

              <p className="practice-reading">{currentDialogue.reading}</p>

              <p className="practice-romanization">
                {currentDialogue.romanization}
              </p>

              <div className="practice-translation">
                {currentDialogue.korean}
              </div>
            </section>

            <p className="practice-guide">
              {isUser
                ? "일본어 문장을 소리 내어 따라 말해 보세요!"
                : "모코의 일본어를 듣고 이해해 보세요!"}
            </p>

            {isUser && (
              <section className="practice-recording">
                <button
                  type="button"
                  className={`practice-mic ${isListening ? "recording" : ""}`}
                  disabled={!isSupported}
                  onClick={() => {
                    if (isListening) {
                      stopListening();
                    } else {
                      window.speechSynthesis?.cancel();
                      startListening();
                    }
                  }}
                >
                  {isListening ? (
                    <Stop size={32} weight="fill" />
                  ) : (
                    <Microphone size={32} weight="fill" />
                  )}
                </button>

                <p>
                  {!isSupported
                    ? "음성 인식을 지원하지 않는 브라우저예요."
                    : isListening
                    ? "듣고 있어요..."
                    : "마이크를 눌러 말해 보세요!"}
                </p>

                {recognitionError && (
                  <p className="practice-recognition-error">
                    {recognitionError}
                  </p>
                )}

                {transcript && (
                  <div className="practice-recognition-result">
                    <span>내가 말한 문장</span>

                    <h3>{transcript}</h3>

                    <p className={isCorrect ? "correct" : "retry"}>
                      {isCorrect
                        ? "잘했어요! 문장이 일치해요!"
                        : "문장이 조금 달라요. 다시 말해 볼까요?"}
                    </p>

                    <button onClick={resetRecognition}>다시 연습하기</button>
                  </div>
                )}
              </section>
            )}

            {/* 하단 버튼 */}
            <div className="practice-actions">
              <button
                className="practice-previous"
                disabled={currentStep === 0}
                onClick={handlePrevious}
              >
                <ArrowLeft size={22} />
              </button>

              <button className="practice-next" onClick={handleNext}>
                {currentStep === dialogues.length - 1
                  ? "회화 완료"
                  : "다음 대화"}

                <ArrowRight size={22} />
              </button>
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </main>
  );
}

export default ConversationPractice;
