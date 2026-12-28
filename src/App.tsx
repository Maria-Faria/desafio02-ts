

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

function App() {
  return (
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
    </BrowserRouter>
  );
}

export default App;
