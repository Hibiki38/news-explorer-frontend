import "./NewsCard.css";

function NewsCard({ title, text, date }) {
  return (
    <div className="card">
      <div className="card__image"></div>
      <div className="card__content">
        <p className="card__date">{date}</p>
        <h3 className="card__title">{title}</h3>
        <p className="card__text">{text}</p>
      </div>
    </div>
  );
}

export default NewsCard;
