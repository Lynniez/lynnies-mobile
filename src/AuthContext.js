import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser, registerUser } from "./api";

const KEY = "lynnies-auth";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ user: null, token: null });
  const [ready, setReady] = useState(false);

  // Retrouve la session enregistrée au démarrage
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((value) => { if (value) setAuth(JSON.parse(value)); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const save = async (data) => {
    const next = { user: data.user, token: data.token };
    setAuth(next);
    await AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  };

  const login = async (email, password) => save(await loginUser({ email, password }));
  const register = async (name, email, password) => save(await registerUser({ name, email, password }));
  const logout = async () => {
    setAuth({ user: null, token: null });
    await AsyncStorage.removeItem(KEY).catch(() => {});
  };

  return <AuthContext.Provider value={{ ...auth, ready, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
