import { useState } from "react";
import { articles } from "./articles";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const filtart = articles.filter((article) => {
    if (search === "") return true;
    const tit = article.title ? article.title.toLowerCase() : "";
    const ct = article.content ? article.content.toLowerCase() : "";

    return (
      tit.includes(search.toLowerCase()) || ct.includes(search.toLowerCase())
    );
  });

  const hlTxt = (txt, search) => {
    if (!search || !search.trim()) return txt;
    const parts = txt.split(new RegExp(`(${search})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      ),
    );
  };

  return (
    <div className="container">
      <h1> Search</h1>
      <input
        type="text"
        placeholder="Searsh your Article.."
        value={search}
        onChange={handleChange}
        className="search-in"
      />
      {search && <p>{filtart.length} posts were found</p>}
      <div className="articles">
        {filtart.map((article) => (
          <div key={article.id} className="article">
            <h2>{hlTxt(article.title, search)}</h2>
            <p className="date">{article.date}</p>
            <p>{hlTxt(article.content, search)}</p>
          </div>
        ))}
      </div>
      {filtart.length === 0 && <p>No Result Found!</p>}
    </div>
  );
}

export default App;
