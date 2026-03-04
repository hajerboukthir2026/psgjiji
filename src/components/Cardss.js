import React from 'react';
import './Cardss.css';

// Données des actualités
const cardsData = [
  {
    id: 1,
    tag: 'Match',
    date: '1 Juin 2025',
    title: 'Victoire éclatante face au Havre !',
    description: "Le PSG s'impose avec autorité et confirme sa domination en Ligue 1. Revivez les meilleurs moments du match.",
    img: 'https://media.psg.fr/image/upload/c_fill,ar_16:9,w_1921,g_auto/f_avif/q_90/v1/jpg_22_skppvm?_a=BAVMn6B00',
    link: '#',
  },
  {
    id: 2,
    tag: 'Actu',
    date: '31 Mai 2025',
    title: 'Dembélé : homme du match incontesté',
    description: "Ousmane Dembélé a livré une prestation XXL ce soir. Retour sur ses statistiques impressionnantes de la soirée.",
    img: 'https://english.ahram.org.eg/Media/News/2025/6/1/2025-638843335250685688-68.jpg',
    link: '#',
  },
  {
    id: 3,
    tag: 'Stats',
    date: '30 Mai 2025',
    title: 'Stats & Facts : les chiffres clés de la saison',
    description: "Découvrez toutes les statistiques qui font du Paris Saint-Germain le club le plus performant de France.",
    img: 'https://english.ahram.org.eg/Media/News/2025/6/1/2025-638843339019826896-982.jpg',
    link: '#',
  },
];

// Composant CardItem : reçoit toutes les données d'une carte via props
function CardItem({ tag, date, title, description, img, link }) {
  return (
    <div className="psg-card">
      <div className="psg-card-img-wrapper">
        <img src={img} alt={title} />
        <span className="card-tag">{tag}</span>
      </div>
      <div className="psg-card-body">
        <div className="card-date">{date}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={link} className="card-read-more">
          Lire la suite <span className="arrow">→</span>
        </a>
      </div>
    </div>
  );
}

// Composant principal Cardss : mappe les données et passe les props à CardItem
function Cardss() {
  return (
    <section className="cards-section">
      <h2>Dernières Actualités</h2>
      <p className="section-subtitle">Toute l'actualité du Paris Saint-Germain</p>
      <div className="cards-grid">
        {cardsData.map((card) => (
          <CardItem key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
}

export default Cardss;