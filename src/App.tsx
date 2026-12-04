

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Account from "./pages/Account";
import { Layout } from "./components/Layout";
import InfoAccount from "./pages/InfoAccount";

function App() {
  return (
    <BrowserRouter >
      <Layout>
        <Routes >
          <Route path="/" element={<Home />} />
          <Route path="/conta/:id" element={<Account />} />
          <Route path="/infoconta" element={<InfoAccount />}/>
          <Route path="*" element={<h1>Rota não encontrada</h1>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
