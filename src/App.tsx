import { 
  Center,
  Flex
} from '@chakra-ui/react'

import { Header } from './components/Header/Header';

<<<<<<< HEAD
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Account from "./pages/Account";
import { Layout } from "./components/Layout";
import InfoAccount from "./pages/InfoAccount";
import { createContext } from "react";

interface IAppContext {
  user: string;
}

export const AppContext =  createContext({} as IAppContext);

const AppContextProvider = ( {children}: any ) => {
  const user = 'Maria';

  return (
    <AppContext.Provider value={{ user }}>
      { children }
    </AppContext.Provider>
  )
};
=======
import { LoginPage } from './pages/LoginPage';
import { AuthProvider, useAuth } from './components/AuthContext';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { UserProfile } from './pages/UserProfile';
>>>>>>> 2a26ddfc497a087f11de73525ba3a534f3c8fc9a

function App() {
  const ProtectedRoute = () => {
    const { user } = useAuth();

    return user ? <Outlet /> : <Navigate to="/" replace />;
  }

  const PublicRoute = () => {
    const { user } = useAuth();
    return user ? <Navigate to="/meu-perfil" replace /> : <Outlet />;
  }

  return (
<<<<<<< HEAD
    <BrowserRouter >
      <AppContextProvider>
        <Layout>
          <Routes >
            <Route path="/" element={<Home />} />
            <Route path="/conta/:id" element={<Account />} />
            <Route path="/infoconta" element={<InfoAccount />}/>
            <Route path="*" element={<h1>Rota não encontrada</h1>} />
          </Routes>
        </Layout>
      </AppContextProvider>
=======
    <BrowserRouter>
      <AuthProvider>
        <Flex   
          minHeight='100vh'
          bgImage='url(/background-login.svg)'
          bgSize='cover'
          backgroundPosition='center'
          bgRepeat='no-repeat'
          direction='column'
        >
          <Header />

          <Center flex='1'>
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path="/" element={<LoginPage />} />
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route path="/meu-perfil" element={<UserProfile />} />
                <Route path="/home" element={<HomePage />} />
              </Route>
            </Routes>
          </Center>
        </Flex >
      </AuthProvider>
>>>>>>> 2a26ddfc497a087f11de73525ba3a534f3c8fc9a
    </BrowserRouter>
  );
}

export default App;
