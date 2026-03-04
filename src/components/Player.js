import React from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import './Player.css';

/**
 * Composant Player
 * Reçoit toutes les informations du joueur via props.
 * Props :
 *   - nom            {string}  Nom complet du joueur
 *   - equipe         {string}  Nom de l'équipe
 *   - nationalite    {string}  Nationalité avec emoji drapeau
 *   - numeroDeMaillot{number}  Numéro de maillot
 *   - age            {number}  Âge du joueur
 *   - imageUrl       {string}  URL de la photo du joueur
 */
function Player({
  nom,
  equipe,
  nationalite,
  numeroDeMaillot,
  age,
  imageUrl,
}) {
  return (
    <Card className="player-card-item">
      {/* Numéro en filigrane */}
      <div className="player-bg-number">#{numeroDeMaillot}</div>

      {/* Image du joueur */}
      <div className="player-img-box">
        <img
          src={imageUrl}
          alt={nom}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/220x200?text=PSG';
          }}
        />
      </div>

      {/* Corps de la carte */}
      <Card.Body>
        {/* Badge numéro de maillot */}
        <Badge className="player-badge">#{numeroDeMaillot}</Badge>

        {/* Nom du joueur */}
        <Card.Title>{nom}</Card.Title>

        {/* Nationalité */}
        <div className="player-nationality">{nationalite}</div>

        <hr />

        {/* Statistiques : âge et équipe */}
        <div className="player-stats-row">
          <div>
            <div className="stat-val">{age}</div>
            <div className="stat-lbl">Âge</div>
          </div>
          <div>
            <div className="stat-equipe">PSG</div>
            <div className="stat-lbl">Équipe</div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

// Valeurs par défaut si aucune prop n'est transmise
Player.defaultProps = {
  nom: 'Achraf Hakimi',
  equipe: 'Paris Saint-Germain',
  nationalite: '🇲🇦 Maroc',
  numeroDeMaillot: 2,
  age: 26,
  imageUrl: 'https://img.a.transfermarkt.technology/portrait/big/397047-1695978148.jpg',
};

export default Player;