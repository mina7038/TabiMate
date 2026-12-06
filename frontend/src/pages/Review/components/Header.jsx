import { CaretLeft, Fire } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";
import HeaderRight from "../../Home/components/Header/HeaderRight";

function Header({ streak, title = "복습하기" }) {
  const navigate = useNavigate();

  return (
    <div className="learning-header">
      <div className="learning-left">
        <button className="learningback-button" onClick={() => navigate(-1)}>
          <CaretLeft size={18} weight="bold" />
        </button>
        <h1>{title}</h1>
      </div>
      <div className="learningstreak-card">
        <HeaderRight bellSize={18} streak={streak} />
      </div>
    </div>
  );
}

export default Header;
