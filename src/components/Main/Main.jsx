import { useState } from "react";
import "./Main.css";
import SearchForm from "../SearchForm/SearchForm";
import NewsCardList from "../NewsCardList/NewsCardList";
import { fetchNews } from "../../utils/newsApi";

function Main({ setIsLoading }) {
  const [articles, setArticles] = useState([]); // All fetched articles
  const [visibleCount, setVisibleCount] = useState(3); // Start showing 3
  const [keyword, setKeyword] = useState("");

  const handleSearch = (searchKeyword) => {
    setKeyword(searchKeyword); // store keyword
    setVisibleCount(3);

    setIsLoading(true);

    fetchNews(searchKeyword)
      .then((data) => {
        const formattedArticles = data.articles.map((article, index) => ({
          id: index,
          title: article.title,
          text: article.description,
          date: article.publishedAt,
        }));
        setArticles(formattedArticles);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  // Slice articles to show only visibleCount
  const visibleArticles = articles.slice(0, visibleCount);

  return (
    <main className="main">
      <SearchForm onSearch={handleSearch} />
      <NewsCardList
        articles={visibleArticles}
        onShowMore={visibleCount < articles.length ? handleShowMore : null}
      />
    </main>
  );
}

export default Main;
