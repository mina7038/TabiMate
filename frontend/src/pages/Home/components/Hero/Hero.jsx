import handmoko from "../../../../assets/images/handmoko.svg";
import bulloon from "../../../../assets/images/bulloon.svg";

function Hero({ nickname, completed }) {
  return (
    <section className="hero">
      <div className="greeting">
        <h2>
          안녕, <span className="name">{nickname}!</span>
        </h2>

        <p>오늘도 모코와 함께</p>
        <p>일본어 한 문장 배워볼까?</p>

        <div className="speech">
          <div className="speech-text">
            {completed ? (
              <>
                <p>오늘도 수고했어!</p>
                <p>내일 또 만나! </p>
              </>
            ) : (
              <>
                <p>오늘도 화이팅!</p>
                <p>모코가 응원할게!</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;