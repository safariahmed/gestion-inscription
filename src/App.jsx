import { useState } from "react";
import FormInscription from "./FormInscription";
import ListeInscrits from "./ListeInscrits";

function App() {
  const [inscrits, setInscrits] = useState([]);

  const ajouterInscription = (nouveau) => {
    setInscrits([...inscrits, nouveau]);
  };

  const supprimerInscription = (id) => {
    setInscrits(inscrits.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h1>Gestion des inscriptions</h1>

      <FormInscription ajouterInscription={ajouterInscription} />

      <ListeInscrits
        inscrits={inscrits}
        supprimerInscription={supprimerInscription}
      />
    </div>
  );
}

export default App;