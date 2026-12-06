import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { getMyInfo } from "../../services/userService";

function KakaoCallback() {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    useEffect(() => {

        const handleKakaoLogin = async () => {

            const token = searchParams.get("token");

            if (!token) {
                navigate("/login", { replace: true });
                return;
            }

            try {

                // 1. JWT 저장
                localStorage.setItem(
                    "accessToken",
                    token
                );

                // 2. 내 정보 조회
                const me = await getMyInfo();

                console.log(me);

                // 3. 기존 이메일 로그인과 동일하게 분기
                if (me.data.onboardingCompleted) {
                    navigate("/", { replace: true });
                } else {
                    navigate("/onboarding", { replace: true });
                }

            } catch (e) {

                console.error(e);

                localStorage.removeItem("accessToken");

                navigate("/login", {
                    replace: true
                });
            }
        };

        handleKakaoLogin();

    }, [searchParams, navigate]);

    return (
        <div>
            카카오 로그인 중...
        </div>
    );
}

export default KakaoCallback;