export default function Card({ card }) {
  return (
    <div className="card">
      <h4>{card.name}</h4>
      <small>{card.tagline}</small>
      <p>{card.description}</p>
      <img src={card.image} alt={card.alt} />
    </div>
  );
}
