import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";

import { getConversationScenarios } from "../../services/conversationService";
import { getLearningStats } from "../../services/learningService";

import Header from "./components/Header/Header";
import BottomNav from "../Home/components/BottomNav/BottomNav";

import crestaurant from "./assets/c-restaurant.svg";
import saveairplane from "./assets/categories/saveairplane.svg";
import savehotel from "./assets/categories/savehotel.svg";
import savefood from "./assets/categories/savefood.svg";
import saveshopping from "./assets/categories/saveshopping.svg";
import savetrain from "./assets/categories/savetrain.svg";
import savetourism from "./assets/categories/savetourism.svg";

import "./ConversationScenarios.css";

const categories = {
  airport: {
    title: "공항에서",
    image: saveairplane,
    description: "일본 여행의 첫걸음!\n공항에서 필요한 표현을 배워요!",
    speech: "いってきます！",
  },
  hotel: {
    title: "호텔에서",
    image: savehotel,
    description: "편안한 여행을 위해\n호텔에서 쓰는 표현을 배워요!",
    speech: "ようこそ！",
  },
  restaurant: {
    title: "식당에서",
    image: savefood,
    description: "맛있는 일본 음식을 즐기며\n주문하는 방법을 연습해 봐요!",
    speech: "いらっしゃいませ！",
  },
  shopping: {
    title: "쇼핑할 때",
    image: saveshopping,
    description: "마음에 드는 물건을 발견했다면?\n쇼핑에 필요한 표현을 배워요!",
    speech: "これ、ください！",
  },
  transport: {
    title: "이동할 때",
    image: savetrain,
    description: "낯선 길에서도 걱정 없이!\n이동할 때 쓰는 표현을 배워요!",
    speech: "どこへ行く？",
  },
  tourism: {
    title: "관광지에서",
    image: savetourism,
    description: "특별한 여행의 추억을 위해\n관광지에서 쓰는 표현을 배워요!",
    speech: "きれいですね！",
  },
};

function ConversationScenarios() {
  const navigate = useNavigate();
  const { category } = useParams();

  const [scenarios, setScenarios] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const currentCategory = categories[category];

  useEffect(() => {
    const loadScenarios = async () => {
      setLoading(true);
      setError(false);
      setScenarios([]);

      try {
        const result = await getConversationScenarios(category);
        setScenarios(result);
      } catch (error) {
        console.error("회화 목록 조회 실패:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (currentCategory) {
      loadScenarios();
    }
  }, [category, currentCategory]);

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

  return (
    <main className="home review-page">
      <div className="app review">
        <Header streak={stats?.streak ?? 0} />

        {!currentCategory ? (
          <p>존재하지 않는 회화 카테고리예요.</p>
        ) : (
          <>
            {/* 상단 카테고리 배너 */}
            <section className="scenario-banner">
              <div className="scenario-banner-content">
                <span className="scenario-category">
                  {category.toUpperCase()}
                </span>

                <div className="scenario-banner-title">
                  <img src={currentCategory.image} alt="" />
                  <h1>{currentCategory.title}</h1>
                </div>

                <p>{currentCategory.description}</p>
              </div>

              <img className="scenario-moko" src={crestaurant} alt="모코" />
              <span className="scenario-moko-speech">
                {currentCategory.speech}
              </span>
              {category === "restaurant" && (
                <span className="scenario-menu-text">メニュー</span>
              )}
            </section>

            {/* 회화 목록 제목 */}
            <section className="scenario-section">
              <div className="scenario-section-title">
                <h2>어떤 대화를 연습할까요?</h2>
                <span>총 {scenarios.length}개</span>
              </div>

              {/* 회화 목록 */}
              <div className="scenario-list">
                {loading ? (
                  <p className="scenario-empty">회화를 불러오고 있어요.</p>
                ) : error ? (
                  <p className="scenario-empty">회화를 불러오지 못했어요.</p>
                ) : scenarios.length === 0 ? (
                  <p className="scenario-empty">아직 준비된 회화가 없어요!</p>
                ) : (
                  scenarios.map((item) => (
                    <button
                      key={item.id}
                      className="scenario-card"
                      onClick={() =>
                        navigate(`/conversation/practice/${item.id}`)
                      }
                    >
                      <div className="scenario-card-icon">
                        <img src={currentCategory.image} alt="" />
                      </div>

                      <div className="scenario-card-info">
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                      </div>

                      <ArrowRight size={22} />
                    </button>
                  ))
                )}
              </div>
            </section>
          </>
        )}
      </div>

      <BottomNav />
    </main>
  );
}

export default ConversationScenarios;
