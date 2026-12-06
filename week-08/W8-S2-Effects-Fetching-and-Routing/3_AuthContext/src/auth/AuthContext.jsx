import { createContext, useContext, useState } from "react";
import * as api from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // The starter works, but it keeps the token in localStorage,
  // where any script on the page (including an injected one) can read it.
  async function login(email, password) {
    const { token, user } = await api.login(email, password);
    localStorage.setItem("token", token);
    setUser(user);
  }

  function logout() {
    setUser(null);
  }

  // TODO 1: keep the token in a useState instead of localStorage, and add token to the value
  // TODO 2: logout clears both the user and the token
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

// TODO 3: throw a helpful error if useAuth is used outside <AuthProvider>:
//   "useAuth must be used inside <AuthProvider>"
export function useAuth() {
  return useContext(AuthContext);
}
