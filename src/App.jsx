import { useState } from 'react';
import Navbar from "./components/Navbar/Navbar";
import Login from "./components/Login/Login";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (email, password) => {
    // Simple validation - in real app, call API
    if (email && password) {
      setUser({ email });
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <main className="flex-grow-1 d-flex align-items-center justify-content-center">
        {isLoggedIn ? (
          <Home user={user} />
        ) : (
          <Login onLogin={handleLogin} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
