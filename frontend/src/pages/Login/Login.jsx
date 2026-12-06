import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Envelope,
  AppleLogo,
  CaretRight,
  LockKey
} from "@phosphor-icons/react";

import "./Login.css";
import sakura from "../../assets/icons/sakura.svg";
import sakura2 from "../../assets/icons/sakura2.svg";
import onsenMoko from "../../assets/images/onsenmoko.svg";
import kakaoIcon from "../../assets/images/kakaoIcon.svg";
import speechBubble from "../../assets/images/speechBubble.svg";


function Login() {

    const navigate = useNavigate();

    const handleKakaoLogin = () => {
        window.location.href =
            "http://localhost:8081/oauth2/authorization/kakao";
    };

    return (
        <div className="app">
            <div className="login-page">

                <div className="login-container">

                    <h1 className="login-logo">
                    Tabi<span>Mate</span>
                        <img className="login-sakura" src={sakura} alt="벚꽃 " />
                    </h1>

                <p className="login-subtitle">
                    모코와 함께하는 일본어 여행
                </p>

                <div className="loginspeech-bubble">
                    <img
                        src={speechBubble}
                        alt="말풍선"
                        className="loginspeech-bg"
                    />
                    <div className="loginspeech-text">
                        <p>어서 와!</p>
                        <p>오늘도 모코와 함께</p>
                        <p>일본어 여행을 떠나보자!</p>
                    </div>
                </div>

                <img
                    src={onsenMoko}
                    alt="온천 모코"
                    className="onsen-moko"
                />



                <div className="login-menu">
                    <button
                        className="login-item email"
                        onClick={() => {
                            navigate("/email-login");
                        }}
                    >
                        <Envelope size={28} color="#FF7F9E" weight="fill"/>
                        <span>이메일로 시작하기</span>
                        <CaretRight size={20} color="#FF7F9E" />
                    </button>

                    <div className="divider">
                        <div className="line"></div>
                        <span>또는</span>
                        <div className="line"></div>
                    </div>

                    <button onClick={handleKakaoLogin} className="login-item kakao">
                        <img src={kakaoIcon} alt="" />
                        <span>카카오로 시작하기</span>
                        <CaretRight size={20} />
                    </button>

                    <button className="login-item">
                        <AppleLogo size={28} weight="fill" />
                        <span>Apple로 시작하기</span>
                        <CaretRight size={20} />
                    </button>

                    <div className="login-info">

                    <div className="info-icon">
                        <LockKey
                            size={18}
                            weight="fill"
                            color="#FF7A9B"
                        />
                    </div>

                    <div className="info-text">
                        <p>로그인하면 학습 기록과</p>
                        <p>즐겨찾기가 안전하게 저장됩니다.</p>
                    </div>

                    <img
                        src={sakura2}
                        alt="벚꽃"
                        className="info-sakura"
                    />

                </div>

                </div>

                

                <div className="policy">
                    이용약관 · 개인정보처리방침
                </div>

                </div>

            </div>
    </div>
    );
}

export default Login;