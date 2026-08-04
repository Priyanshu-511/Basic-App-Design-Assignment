import { createContext, useContext, useState } from "react";
import client from "../api/client";
import tracker from "../utils/tracker";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [error, setError] = useState(null);

  function setLoggedInUser(username) {
    const userObj = { username };
    setUser(userObj);
    localStorage.setItem("user", JSON.stringify(userObj));
    tracker.setUser(username);
  }

  async function signup(username, password) {
    try {
      await client.post("/api/auth/signup", { username, password });
      setLoggedInUser(username);
      tracker.log("signup", { component: "auth", description: `${username} signed up` });
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function login(username, password) {
    try {
      await client.post("/api/auth/login", { username, password });
      setLoggedInUser(username);
      tracker.log("login", { component: "auth", description: `${username} logged in` });
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  function logout() {
    tracker.log("logout", { component: "auth", description: `${user?.username} logged out` });
    tracker.flush();
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, error, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
