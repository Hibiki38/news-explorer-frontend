import { useState } from "react";
import "./Main.css";
import SearchForm from "../SearchForm/SearchForm";
import NewsCardList from "../NewsCardList/NewsCardList";
import { fetchNews } from "../../utils/newsApi";

function Main({ setIsLoading }) {
  const [articles, setArticles] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [keyword, setKeyword] = useState("");

  const handleSearch = (searchKeyword) => {
    setKeyword(searchKeyword);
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
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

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
