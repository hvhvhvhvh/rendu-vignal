import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Accueil from "./accueil";
import Apropos from "./Apropos";
import Taches from "./Taches";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="apropos" element={<Apropos />} />
          <Route path="taches" element={<Taches />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
