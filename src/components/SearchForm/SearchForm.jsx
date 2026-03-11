import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(keyword);
  };

  return (
    <section className="search">
      <h2 className="search__title">What’s going on in the world?</h2>

      <form className="search__form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter topic"
          className="search__input"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="search__button">
          Search
        </button>
      </form>
    </section>
  );
}

export default SearchForm;
