import { Link, Outlet } from "react-router-dom";

function App() {
  return (

    <>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/taches">Tâches</Link>
        <Link to="/apropos">À propos</Link>
      </nav>

      <Outlet />
    </>
  );
}

export default App;
