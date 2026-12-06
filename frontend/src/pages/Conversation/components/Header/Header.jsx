import { CaretLeft, Fire } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";
import HeaderRight from "../../../Home/components/Header/HeaderRight";

function Header({ streak }) {
  const navigate = useNavigate();
  return (
    <div className="learning-header">
      <div className="learning-left">
        <button className="learningback-button" onClick={() => navigate(-1)}>
          <CaretLeft size={18} weight="bold" />
        </button>
        <h1>대화하기</h1>
      </div>
      <div className="learningstreak-card">
        <HeaderRight bellSize={18} streak={streak} />
      </div>
    </div>
  );
}

export default Header;
