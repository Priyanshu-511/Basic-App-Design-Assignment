import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        Home
      </Link>
      {user && (
        <div className="navbar__right">
          <Link to="/export">Download logs</Link>
          <span className="navbar__user">{user.username}</span>
          <button className="btn btn--ghost" onClick={logout}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}