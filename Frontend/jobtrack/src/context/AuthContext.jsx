import { createContext, useContext, useState } from "react";

//create context to share auth info across components
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  // Initialize authentication state using previously saved login information.
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    // Convert the saved JSON string back into a JavaScript object.
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isAuthenticated = Boolean(token);
  // Update authentication state after a successful login.
  const login = (loginData) => {
    const userData = {
      userId: loginData.userId,
      username: loginData.username,
      fullName: loginData.fullName,
    };
    localStorage.setItem("token", loginData.token);
    localStorage.setItem("user", JSON.stringify(userData));
    // Update the React state immediately.
    setToken(loginData.token);
    setUser(userData);
  };
  // Clear authentication information during logout.
  const logout = () => {
    console.log("Before logout:", localStorage.getItem("token"));
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Update the React state immediately.
    setToken(null);
    setUser(null);
    console.log("After logout:", localStorage.getItem("token"));
  };

  // Make authentication information and functions available to components.
  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
// Custom hook to access authentication information easily.
export function useAuth() {
  return useContext(AuthContext);
}
