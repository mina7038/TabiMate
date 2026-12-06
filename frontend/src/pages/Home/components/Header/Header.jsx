
import HeaderLeft from "./HeaderLeft";
import HeaderRight from "./HeaderRight";

function Header({ streak }) {
  return (
    <header className="header">
      <HeaderLeft />
      <HeaderRight streak={streak} bellSize={25} />
    </header>
  );
}

export default Header;