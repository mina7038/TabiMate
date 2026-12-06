import { NavLink } from "react-router-dom";
import homeIcon from "../../../../assets/icons/homeIcon.svg";
import learningIcon from "../../../../assets/icons/learningIcon.svg";
import talkIcon from "../../../../assets/icons/talkIcon.svg";
import againIcon from "../../../../assets/icons/againIcon.svg";
import myIcon from "../../../../assets/icons/myIcon.svg";

import "./BottomNav.css";

const navItems = [
  {
    label: "홈",
    path: "/",
    icon: homeIcon,
    theme: "pink",
    end: true,
  },
  {
    label: "학습",
    path: "/learning",
    icon: learningIcon,
    theme: "blue",
  },
  {
    label: "회화",
    path: "/conversation",
    icon: talkIcon,
    theme: "green",
  },
  {
    label: "복습",
    path: "/review",
    icon: againIcon,
    theme: "purple",
  },
  {
    label: "마이",
    path: "/mypage",
    icon: myIcon,
    theme: "beige",
  },
];

function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="하단 메뉴">
      <div className="bottom-nav-inner">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `bottom-nav-item ${item.theme} ${isActive ? "active" : ""}`
            }
          >
            {({ isActive }) => (
              <div className={`bottom-nav-content ${isActive ? "active" : ""}`}>
                <span className="bottom-nav-icon">
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="bottom-nav-icon-img"
                  />
                </span>

                <span className="bottom-nav-label">{item.label}</span>
              </div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomNav;
