import { useAuth } from "../components/AuthContext"

export const HomePage = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <h1>Bem-vindo, {user?.name}!</h1>
      <button onClick={logout}>Sair</button>
    </>
  )
}