export default function Navbar({ onLogout }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">
        AI Resume Builder
      </span>

      <button
        className="btn btn-outline-light"
        onClick={onLogout}
      >
        Logout
      </button>
    </nav>
  );
}
