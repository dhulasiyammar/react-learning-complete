import React, { useState } from "react";
import "./SearchBar.css";

export default function SearchBar(props) {
  const [term, setTerm] = useState("");

  const search = (searchTerm) => {
    const trimmedTerm = searchTerm.trim();
    if (!trimmedTerm) {
      return;
    }
    props.onSearch(trimmedTerm);
  };

  const handleTermChange = (event) => {
    setTerm(event.target.value);
  };

  const handleSearchClick = () => {
    search(term);
  };

  return (
    <div className="SearchBar">
      <input
        value={term}
        placeholder="Enter A Song, Album, or Artist"
        onChange={handleTermChange}
      />
      <button className="SearchButton" onClick={handleSearchClick}>
        SEARCH
      </button>
    </div>
  );
}
