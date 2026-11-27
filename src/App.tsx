import { Center, Flex } from "@chakra-ui/react";

import { Header } from "./components/Header/Header";
import { LoginForm } from "./components/LoginForm/LoginForm";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Account from "./pages/Account";
import { Layout } from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="conta" element={<Account />} />
          <Route path="*" element={<h1>Rota não encontrada</h1>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
