import { 
  Center,
  Flex
} from '@chakra-ui/react'

import { Header } from './components/Header/Header';


import { LoginPage } from './pages/LoginPage';
import { AuthProvider, useAuth } from './components/AuthContext';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { UserProfile } from './pages/UserProfile';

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
    </BrowserRouter>
  );
}

export default App;
