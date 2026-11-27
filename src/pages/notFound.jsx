import { Link } from "react-router";

const NotFound = () => {
  return (
    <>
      <div className="not-found-container">
        <div className="not-found-box">
          <h1>404</h1>
          <p>oops! the page you looking for does'nt exist anymore </p>
          <Link to="/">go back home</Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
