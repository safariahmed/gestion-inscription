import { useState } from "react";

function FormInscription({ ajouterInscription }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const nouvelleInscription = {
      id: Date.now(),
      nom,
      email,
    };

    ajouterInscription(nouvelleInscription);

    setNom("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Ajouter</button>
    </form>
  );
}

export default FormInscription;