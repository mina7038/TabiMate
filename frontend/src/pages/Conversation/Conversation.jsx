import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLearningStats } from "../../services/learningService";
import { BookOpenText, ChatsCircle, ArrowRight } from "@phosphor-icons/react";

import "./Conversation.css";

import BottomNav from "../Home/components/BottomNav/BottomNav";
import Header from "./components/Header/Header";
import conversationmoko from "./assets/conversationmoko.svg";
import conversation1 from "./assets/conversation1.svg";
import conversation2 from "./assets/conversation2.svg";

import saveairplane from "./assets/categories/saveairplane.svg";
import savehotel from "./assets/categories/savehotel.svg";
import savefood from "./assets/categories/savefood.svg";
import saveshopping from "./assets/categories/saveshopping.svg";
import savetrain from "./assets/categories/savetrain.svg";
import savetourism from "./assets/categories/savetourism.svg";
import conversationmap from "./assets/conversationmap.svg";

const situations = [
  {
    id: "airport",
    image: saveairplane,
    title: "공항에서",
    description: "체크인, 탑승, 입국 등",
  },
  {
    id: "hotel",
    image: savehotel,
    title: "호텔에서",
    description: "체크인, 문의, 요청 등",
  },
  {
    id: "restaurant",
    image: savefood,
    title: "식당에서",
    description: "주문, 추천, 계산 등",
  },
  {
    id: "shopping",
    image: saveshopping,
    title: "쇼핑할 때",
    description: "상품 문의, 결제, 포장 등",
  },
  {
    id: "transport",
    image: savetrain,
    title: "이동할 때",
    description: "전철, 버스, 길 찾기 등",
  },
  {
    id: "tourism",
    image: savetourism,
    title: "관광지에서",
    description: "입장, 체험, 사진 촬영 등",
  },
];

const recommendedConversation = {
  id: "restaurant",
  title: "식당에서",
  description: "일본 음식점에서 주문하는 법을 연습해요!",
  image: savefood,
};

function Conversation() {
  const [selectedMode, setSelectedMode] = useState("scenario");

  const [stats, setStats] = useState(null);

  const navigate = useNavigate();

  // 연속 학습 조회
  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getLearningStats();

        setStats(result.data);
      } catch (error) {
        console.error("학습 통계 조회 실패:", error.response?.data || error);
      }
    };

    loadStats();
  }, []);

  const handleSelectSituation = (id) => {
    if (selectedMode === "scenario") {
      navigate(`/conversation/scenarios/${id}`);
    } else {
      alert("AI 자유회화는 준비 중이에요!");
    }
  };

  return (
    <main className="home review-page">
      <div className="app review">
        <Header streak={stats?.streak ?? 0} />
        <section className="review-header review">
          <p className="dahyun">모코와 함께</p>
          <p>
            <span>일본어</span>로 대화해요!
          </p>
        </section>

        <section className="review-sentence">
          <p>여행에서 만나는 상황을</p>
          <p>미리 연습해 봐요!</p>
          <div className="review-moko conversation">
            <img src={conversationmoko}></img>
            <span className="conversation-moko-speech">こんにちは！</span>
          </div>
        </section>

        <section className="conversation-modes" aria-label="회화 방식 선택">
          <button
            type="button"
            className={`conversation-mode scenario ${
              selectedMode === "scenario" ? "selected" : ""
            }`}
            aria-pressed={selectedMode === "scenario"}
            onClick={() => setSelectedMode("scenario")}
          >
            <img
              src={conversation1}
              alt=""
              className="conversation-mode-image"
            />

            <strong>상황별 회화</strong>
            <span>준비된 대화로 차근차근</span>
            <small className="conversation-mode-action">
              연습하기 <ArrowRight size={17} weight="bold" />
            </small>
          </button>

          <button
            type="button"
            className={`conversation-mode ai ${
              selectedMode === "ai" ? "selected" : ""
            }`}
            aria-pressed={selectedMode === "ai"}
            onClick={() => setSelectedMode("ai")}
          >
            <img
              src={conversation2}
              alt=""
              className="conversation-mode-image"
            />

            <strong>AI 자유회화</strong>
            <span>자유롭게 실전 대화하기</span>
            <small className="conversation-mode-action">
              대화하기 <ArrowRight size={17} weight="bold" />
            </small>
          </button>
        </section>

        <section className="conversation-recommend">
          <button
            type="button"
            className="conversation-recommend-card"
            onClick={() => handleSelectSituation(recommendedConversation.id)}
          >
            <img
              src={conversationmap}
              alt=""
              className="conversation-recommend-map"
            />

            <div className="conversation-recommend-content">
              <h3>오늘의 추천 회화 ✨</h3>

              <div className="conversation-recommend-title">
                <img src={recommendedConversation.image} alt="" />
                <strong>{recommendedConversation.title}</strong>
              </div>

              <p>{recommendedConversation.description}</p>
            </div>

            <span className="conversation-recommend-arrow">
              <ArrowRight size={25} weight="bold" color="#69AA85" />
            </span>
          </button>
        </section>

        <section className="conversation-situations">
          <div className="conversation-section-title">
            <h2>상황을 선택해 보세요!</h2>
            <span>전체 보기</span>
          </div>

          <div className="conversation-situation-grid">
            {situations.map((item) => (
              <button
                key={item.id}
                type="button"
                className="conversation-situation"
                onClick={() => handleSelectSituation(item.id)}
              >
                <span className="conversation-situation-icon">
                  <img src={item.image} alt="" />
                </span>

                <span className="conversation-situation-info">
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </span>

                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </section>
      </div>
      <BottomNav />
    </main>
  );
}

export default Conversation;
