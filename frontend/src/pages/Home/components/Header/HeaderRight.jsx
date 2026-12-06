import { Bell } from "@phosphor-icons/react";

import fire from "../../../../assets/icons/fire.svg";
function HeaderRight({bellSize = 25, streak = 0}) {
  return (

      <div className="header-right">
        <div className="streak">
          <img
            className="fire"
            src={fire}
            alt="연속 학습"
          />

          <span className="streakspan">
          {streak}일
        </span>
        </div>

        <button className="alarm">
          <Bell
            size={bellSize}
            weight="regular"
            color="#51422d"
          />
        </button>
      </div>
  );
}

export default HeaderRight;