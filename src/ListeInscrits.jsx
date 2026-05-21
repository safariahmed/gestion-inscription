function ListeInscrits({ inscrits, supprimerInscription }) {
  return (
    <div>
      <h2>Liste des inscrits</h2>

      {inscrits.map((item) => (
        <div key={item.id}>
          <p>
            {item.nom} - {item.email}
          </p>

          <button onClick={() => supprimerInscription(item.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}

export default ListeInscrits;