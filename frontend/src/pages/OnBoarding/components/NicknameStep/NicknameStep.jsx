import "./NicknameStep.css";

import speechBubble from "../../../../assets/images/speechBubble.svg";
import skechmoko from "../../../../assets/images/skechmoko.svg";

function NicknameStep({
  nickname,
  setNickname,
  onNext,
})
{
  const isValidNickname =
  nickname.trim().length >= 2 &&
  nickname.trim().length <= 8;

  return (
    <div className="nickname-step">

      <div className="nickname-speech">

        <img
          src={skechmoko}
          alt="말풍선"
          className="skechmoko"
        />

        <div className="nickname-text">

          <p>어떤 <span>이름</span>으로</p>
          <p>불러줄까?</p>

        </div>

      </div>

      <input
        className="nickname-input"
        placeholder="내 이름을 적어줄게!"

        maxLength={7}

        value={nickname}

        onChange={(e)=>
          setNickname(e.target.value)
        }
      />

      <p className="preview">

        {nickname
          ? `안녕, ${nickname}!`
          : "2~8글자의 닉네임을 입력해줘!"}

      </p>

      <button
  className="next-button"
  disabled={!isValidNickname}
  onClick={onNext}
>
  다음
</button>

    </div>
  );
}

export default NicknameStep;