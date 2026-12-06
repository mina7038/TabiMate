import "./WelcomeStep.css";

import carriermoko from "../../../../assets/images/carriermoko.svg";
import waitingMoko from "../../../../assets/images/waitingmoko.svg";

function WelcomeStep({ onNext }) {
  return (
    <div className="welcome-step">

      <div className="welcome-content">

        <div className="welcome-speech">

          <div className="welcomespeech-text">
            <p>안녕! 나는 모코야</p>
            <p><span>일본어 여행</span>, 같이 떠나볼까?</p>
          </div>

        </div>

        <img
          src={carriermoko}
          alt="모코"
          className="welcome-moko"
        />

      </div>

      <button
        className="welcome-button"
        onClick={onNext}
      >
        시작하기
      </button>

    </div>
  );
}

export default WelcomeStep;