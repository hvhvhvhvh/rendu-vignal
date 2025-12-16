import { useState } from "react";

interface Tache {
  id: number;
  texte: string;
  fait: boolean;
}

function GestionTaches() {
  const [texte, setTexte] = useState("");
  const [taches, setTaches] = useState<Tache[]>([]);

  function ajouterTache(e: React.FormEvent) {
    e.preventDefault();

    if (!texte.trim()) return;

    const nouvelleTache: Tache = {
      id: Date.now(),
      texte,
      fait: false,
    };

    setTaches([...taches, nouvelleTache]);
    setTexte("");
  }

  function marquerCommeFaite(id: number) {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, fait: !t.fait } : t
      )
    );
  }

  function supprimerTache(id: number) {
    setTaches(taches.filter((t) => t.id !== id));
  }

  return (
    <div>
      <h2>liste des tâches</h2>

      <form onSubmit={ajouterTache}>
        <input
          type="text"
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Ajouter une tâche"
        />
        <button type="submit">Ajouter</button>
      </form>

      <ul>
        {taches.map((t) => (
          <li key={t.id}>
            <div
              onClick={() => marquerCommeFaite(t.id)}
              >
              {t.texte}

            </div>

 <button onClick={() => supprimerTache(t.id)} >
              supprime
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GestionTaches;
// utilisation de l ia pour le script" gestionnaire des taches "pour corriger les erreurs et m'aider sur la creation manquant