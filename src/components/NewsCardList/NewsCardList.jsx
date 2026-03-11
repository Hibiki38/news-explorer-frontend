import "./NewsCardList.css";

function NewsCard({ article }) {
  return (
    <div className="news-card">
      <h3 className="news-card__title">{article.title}</h3>
      <p className="news-card__text">{article.text}</p>
      <p className="news-card__date">
        {new Date(article.date).toLocaleDateString()}
      </p>
    </div>
  );
}

function NewsCardList({ articles, onShowMore }) {
  if (!articles.length) {
    return <p className="news-card-list__empty">No articles found.</p>;
  }

  return (
    <section className="news-card-list">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}

      {onShowMore && (
        <button className="news-card-list__more" onClick={onShowMore}>
          Show More
        </button>
      )}
    </section>
  );
}

export default NewsCardList;
