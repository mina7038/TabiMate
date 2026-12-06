import { BrowserRouter, Routes, Route } from "react-router-dom";

import "../App.css";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import EmailLogin from "../pages/EmailLogin/EmailLogin";
import ProtectedRoute from "../components/ProtectedRoute";
import VerifyCode from "../pages/VerifyCode/VerifyCode";
import OnBoarding from "../pages/OnBoarding/OnBoarding";
import Learning from "../pages/Learning/Learning";
import LearningComplete from "../pages/Learning/components/LearningComplete";
import KakaoCallback from "../pages/Auth/KakaoCallback";
import Review from "../pages/Review/Review";
import ReviewFavorites from "../pages/Review/ReviewFavorites";
import ReviewLearning from "../pages/Review/ReviewLearning";
import ReviewComplete from "../pages/Review/ReviewComplete";
import Conversation from "../pages/Conversation/Conversation";
import ConversationScenarios from "../pages/Conversation/ConversationScenarios";
import ConversationPractice from "../pages/Conversation/ConversationPractice";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/email-login" element={<EmailLogin />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/onboarding" element={<OnBoarding />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/learning/complete" element={<LearningComplete />} />
        <Route path="/oauth/kakao" element={<KakaoCallback />} />
        <Route path="/review" element={<Review />} />
        <Route path="/review/favorites" element={<ReviewFavorites />} />
        <Route path="/review/learning" element={<ReviewLearning />} />
        <Route path="/review/complete" element={<ReviewComplete />} />
        <Route path="/conversation" element={<Conversation />} />
        <Route
          path="/conversation/scenarios/:category"
          element={<ConversationScenarios />}
        />
        <Route
          path="/conversation/practice/:id"
          element={<ConversationPractice />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
