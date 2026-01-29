import { createContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(true);

  useEffect(() => {
    api
      .get("/profile")
      .then(() => setAuthenticated(true))
      .catch(() => setAuthenticated(true));
  }, []);

  return (
    <AuthContext.Provider value={{ authenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider, AuthContext };
