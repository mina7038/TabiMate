import "../../App.css";
import "./Home.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import home from "../../assets/images/home.svg";

import { getMyInfo } from "../../services/userService";
import { getLearningStats } from "../../services/learningService";
import { getTodaySentence } from "../../services/sentenceService";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import TodayCard from "./components/TodayCard/TodayCard";
import BottomNav from "./components/BottomNav/BottomNav";
import LearningStats from "./components/LearningStats/LearningStats";

function App() {
  const navigate = useNavigate();
  const [today, setToday] = useState(null);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const result = await getMyInfo();

        setUser(result.data);
      } catch (e) {
        console.error(e);
      }
    }

    loadUser();
  }, []);

  useEffect(() => {
    async function loadToday() {
      try {
        const result = await getTodaySentence();

        setToday(result);
      } catch (e) {
        console.error(e);
      }
    }

    loadToday();
  }, []);

  const showVoices = () => {
    const voices = speechSynthesis.getVoices();

    voices
      .filter((voice) => voice.lang === "ja-JP")
      .forEach((voice) => {
        console.log(voice.name);
      });
  };

  useEffect(() => {
    speechSynthesis.onvoiceschanged = () => {
      showVoices();
    };
  }, []);

  const speak = () => {
    if (!today) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(today.japanese);

    const voices = speechSynthesis.getVoices();

    const kyoko = voices.find((voice) => voice.name === "Kyoko");

    if (kyoko) {
      utterance.voice = kyoko;
    }

    utterance.lang = "ja-JP";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getLearningStats();

        setStats(result.data);
      } catch (e) {
        console.error("학습 통계 조회 실패", e);
      }
    };

    loadStats();
  }, []);

  if (!today) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <main className="home">
      <img src={home} alt="" className="home-background" />
      <div className="app">
        <Header streak={stats?.streak ?? 0} />

        {/* 모코 */}
        <Hero nickname={user?.nickname} completed={today.completed} />

        {/* 오늘의 일본어 */}
        <TodayCard
          today={today}
          onSpeak={speak}
          onNext={() => navigate("/learning")}
        />
        <LearningStats stats={stats} />
      </div>

      <BottomNav />
    </main>
  );
}

export default App;
