import { createContext, ReactNode, useContext, useState } from "react"
import { authenticateUser, User } from "../api"

type AuthContextType = {
  user: User | null
  login: (cpf: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null);
const KEY = 'user';

const getUserFromLocalStorage = (): User | null => {
  try {
    const userData = localStorage.getItem(KEY);
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [ user, setUser ] = useState<User | null>(getUserFromLocalStorage());

  const login = async (cpf: string, password: string) => {
    const data = await authenticateUser(cpf, password);
    localStorage.setItem(KEY, JSON.stringify(data));
    setUser(data);
  }

  const logout = () => {
    localStorage.removeItem(KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  if(!context) throw new Error('useAuth precisa estar dentro do AuthProvider');

  return context;
}