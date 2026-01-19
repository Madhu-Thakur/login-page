function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav className="navbar navbar-light bg-success bg-opacity-25 ">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Login-Page</span>
        {isLoggedIn && (
          <button className="btn btn-outline-light" onClick={onLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
