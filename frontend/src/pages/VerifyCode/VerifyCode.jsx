import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    sendVerificationCode,
    verifyVerificationCode,
    loginUser,
} from "../../services/authService";

import { getMyInfo } from "../../services/userService";

import {
    ArrowLeft,
    ClockCountdown,
    LockKey
} from "@phosphor-icons/react";

import "./VerifyCode.css";
import sakura from "../../assets/icons/sakura.svg";
import sakura2 from "../../assets/icons/sakura2.svg";
import sakura5 from "../../assets/icons/sakura5.svg";
import letter from "../../assets/images/letter.svg";
import mailBox from "../../assets/images/mailbox.svg";
import speechBubble from "../../assets/images/speechBubble.svg";
import waitingMoko from "../../assets/images/waitingmoko.svg";


function VerifyCode() {

    const location = useLocation();

    const email = location.state?.email;

    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300);

    const navigate = useNavigate();

    useEffect(() => {

        if (!email) {

            navigate("/email-login");

        }

    }, [email, navigate]);



    const handleVerifyCode = async () => {

    if (!code) {
        alert("인증번호를 입력해주세요.");
        return;
    }

    try {

        setLoading(true);

        await verifyVerificationCode(email, code);

        const result = await loginUser(email);

        localStorage.setItem(
            "accessToken",
            result.data.accessToken
        );

        const me = await getMyInfo();

        console.log(me);

        if (me.data.onboardingCompleted) {
            navigate("/");
        } else {
            navigate("/onboarding");
        }

    } catch (e) {

        console.error(e);

        alert("인증에 실패했습니다.");

    } finally {

        setLoading(false);

    }

};

useEffect(() => {

    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);

}, [timeLeft]);

const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
const seconds = String(timeLeft % 60).padStart(2, "0");

const handleResendCode = async () => {

    try{

        await sendVerificationCode(email);

        setTimeLeft(300);

        setCode("");

    }catch(e){

        console.error(e);

        alert("다시 전송에 실패했습니다.");

    }

    document.querySelector(".otp-hidden-input")?.focus();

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

                            {timeLeft === 0 ? (
                                <>
                                    <p>인증번호가 만료됐어</p>
                                    <p>다시 받아줘!</p>
                                </>
                            ) : (
                                <>
                                    <p>메일을 확인하고</p>
                                    <p>인증번호를 입력해 줘!</p>
                                </>
                            )}

                    </div>
                    <img
                        src={sakura5}
                        alt="벚꽃"
                        className="email-sakura"
                    />
                    <img
                    src={mailBox}
                    alt="우체통"
                    className="email-mailbox"
                />
                <img
                    src={letter}
                    alt="편지"
                    className="email-letter"
                />

                </div>

                
                
                <img
                    src={waitingMoko}
                    alt="이메일모코"
                    className="email-moko"
                />

                <div className="email-card">

                    <div className="verify-desc">
                        <span>{email}</span>
                        <p>으로 인증번호를 보냈어요.</p>
                        
                    </div>
                    <div
                        className="otp-wrapper"
                        onClick={() =>
                            document.querySelector(".otp-hidden-input").focus()
                        }
                    >

                    <input
                        className="otp-hidden-input"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={code}
                        onChange={(e) =>
                            setCode(
                                e.target.value.replace(/\D/g, "")
                            )
                        }
                    />

                    {[...Array(6)].map((_, index) => (

                        <div
                            key={index}
                            className={`otp-box ${
                                index === code.length ? "active" : ""
                            }`}
                        >
                            {code[index] || ""}
                        </div>

                    ))}

                </div>

                <div
                    className={`timer ${
                        timeLeft === 0
                            ? "expired"
                            : timeLeft <= 10
                            ? "danger"
                            : timeLeft <= 30
                            ? "warning"
                            : ""
                    }`}
                >

                    <ClockCountdown
                        size={18}
                        weight="bold"
                    />

                    <span>
                        {timeLeft === 0
                            ? "인증번호가 만료되었습니다."
                            : `${minutes}:${seconds}`}
                    </span>

                </div>

                    <button
                        className="email-button"
                        onClick={handleVerifyCode}
                        disabled={loading}
                    >
                        {loading ? "확인 중..." : "확인"}
                    </button>

                    <button
                        className="resend-button"
                        onClick={handleResendCode}
                        disabled={loading}
                    >
                    인증번호 다시 받기
                </button>

                </div>

                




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

export default VerifyCode;