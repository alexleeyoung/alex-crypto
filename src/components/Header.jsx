import { Link } from "react-router";
const Header = () => {
  return (
    <>
      <header>
        <ul>
          <li>
            <Link to="/">home</Link>
          </li>
          <li>
            <Link to="/about">about</Link>
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;
