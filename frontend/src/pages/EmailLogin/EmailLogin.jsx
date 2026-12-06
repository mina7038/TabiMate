import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    sendVerificationCode,
} from "../../services/authService";

import {
    ArrowLeft,
    LockKey
} from "@phosphor-icons/react";

import "./Email.css";
import sakura from "../../assets/icons/sakura.svg";
import sakura2 from "../../assets/icons/sakura2.svg";
import sakura5 from "../../assets/icons/sakura5.svg";
import emailMoko from "../../assets/images/emailmoko.svg";
import speechBubble from "../../assets/images/speechBubble.svg";


function EmailLogin() {

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSendCode = async () => {

        if (!email) {
            alert("이메일을 입력해주세요.");
            return;
        }

        try {

            setLoading(true);

            await sendVerificationCode(email);

            navigate("/verify-code", {
                state: {
                    email,
                },
            });

        } catch (e) {

            console.error(e);

            alert("인증번호 전송에 실패했습니다.");

        } finally {

            setLoading(false);

        }
    };




    return (
        <div className="app email">
            <div className="login-page">

                <div className="login-container">
                    <button
                        className="back-button"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft size={23} color="#5B4634" />
                    </button>
                    <h1 className="login-logo">
                    Tabi<span>Mate</span>
                        <img className="login-sakura" src={sakura} alt="벚꽃 " />
                    </h1>

                <p className="login-subtitle">
                    모코와 함께하는 일본어 여행
                </p>

                <div className="emailspeech-bubble">
                    <img
                        src={speechBubble}
                        alt="말풍선"
                        className="emailspeech-bg"
                    />
                    <div className="emailspeech-text">
                        <p>이메일을 입력하면</p>
                        <p>인증번호를 보내줄게!</p>
                    </div>
                    <img
                        src={sakura5}
                        alt="벚꽃"
                        className="email-sakura"
                    />
                </div>
                
                <img
                    src={emailMoko}
                    alt="이메일모코"
                    className="email-moko"
                />

                <div className="email-card">

                    <label className="email-label">
                        이메일 주소
                    </label>

                    <input
                        type="email"
                        className="email-input"
                        placeholder="예) example@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <button
                        className="email-button"
                        onClick={handleSendCode}
                        disabled={loading}
                    >
                        {loading ? "전송 중..." : "인증번호 받기"}
                    </button>

                </div>

                <button
                    className="back-login-button"
                    onClick={() => navigate("/login")}
                >
                    <ArrowLeft
                            size={20}
                            weight="bold"
                    />

                    <span>다른 로그인 방법으로 돌아가기</span>
                </button>


                <div className="emaillogin-menu">

                    <div className="emailinfo-info">

                    <div className="emailinfo-icon">
                        <LockKey
                            size={18}
                            weight="fill"
                            color="#FF7A9B"
                        />
                    </div>


                    <div className="emailinfo-text">
                        <p>로그인하면 학습 기록과</p>
                        <p>즐겨찾기가 안전하게 저장됩니다.</p>
                    </div>

                    <img
                        src={sakura2}
                        alt="벚꽃"
                        className="imailinfo-sakura"
                    />

                </div>

                </div>


                </div>

            </div>
    </div>
    );
}

export default EmailLogin;