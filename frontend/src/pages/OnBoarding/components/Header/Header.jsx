import "./Header.css";

import sakura from "../../../../assets/icons/sakura.svg";

function Header() {
  return (
    <header className="onboarding-header">

      <h1 className="onboarding-logo">
        Tabi<span>Mate</span>

        <img
          src={sakura}
          alt="벚꽃"
          className="onboarding-sakura"
        />
      </h1>

      <p className="onboarding-subtitle">
        모코와 함께하는 일본어 여행
      </p>

    </header>
  );
}

export default Header;