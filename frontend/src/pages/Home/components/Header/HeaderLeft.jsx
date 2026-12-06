import "./Header.css";
import sakura from "../../../../assets/icons/sakura.svg";

function HeaderLeft() {
  return (

      <div className="header-left">
        <h1 className="logo">
          Tabi<span>Mate</span>
          <img
            className="sakura"
            src={sakura}
            alt="벚꽃"
          />
        </h1>

        <p>모코와 함께하는 일본어 여행</p>
      </div>
  );
}

export default HeaderLeft;