import React from 'react';
import Player from './Player';
import players from './Players';

/**
 * Composant PlayersListe
 * Importe la liste des joueurs depuis Players.js
 * et rend un composant Player pour chacun en passant les props via spread.
 */
function PlayersListe() {
  return (
    <section className="players-list-section">
      <h2>Nos Joueurs</h2>
      <p className="section-subtitle">L'effectif du Paris Saint-Germain 2024/25</p>
      <div className="players-list-grid">
        {players.map((player) => (
          // On passe toutes les propriétés du joueur comme props avec le spread operator
          <Player key={player.id} {...player} />
        ))}
      </div>
    </section>
  );
}

export default PlayersListe;