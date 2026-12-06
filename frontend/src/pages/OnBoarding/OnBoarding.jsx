import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./OnBoarding.css";
import Header from "./components/Header/Header";
import Progress from "./components/Progress/Progress";

import WelcomeStep from "./components/WelcomeStep/WelcomeStep";
import NicknameStep from "./components/NicknameStep/NicknameStep";
import LevelStep from "./components/LevelStep/LevelStep";
import CategoryStep from "./components/CategoryStep/CategoryStep";

function OnBoarding() {
  const navigate = useNavigate();

  // 현재 단계
  const [step, setStep] = useState(0);

  // 온보딩 데이터
  const [nickname, setNickname] = useState("");
  const [level, setLevel] = useState("BEGINNER");
  const [categories, setCategories] = useState([]);
  


  // 관심 카테고리 선택
  const toggleCategory = (category) => {
    if (categories.includes(category)) {
        setCategories(categories.filter((c) => c !== category));
    } else {
        if (categories.length >= 3) {
            setCategories([
                ...categories.slice(1), // 첫 번째 선택 제거
                category,
            ]);
        } else {
            setCategories([...categories, category]);
        }
    }
  };

  // 마지막 완료
  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.patch(
        "http://localhost:8081/api/users/onboarding",
        {
          nickname,
          level,
          categories,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/");
    } catch (e) {
      console.error(e);
      alert("온보딩 저장에 실패했습니다.");
    }
  };

  return (
    <div className="onboarding-container">
      <Header />

      <Progress step={step} />

      {step === 0 && (
        <WelcomeStep
          onNext={() => setStep(1)}
        />
      )}

      {step === 1 && (
        <NicknameStep
          nickname={nickname}
          setNickname={setNickname}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <LevelStep
          level={level}
          setLevel={setLevel}
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <CategoryStep
          categories={categories}
          toggleCategory={toggleCategory}
          onFinish={handleSubmit}
        />
      )}

    </div>
  );
}

export default OnBoarding;