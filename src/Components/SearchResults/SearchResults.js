//import "./searchResults.css";
import React from "react";
import "./SearchResults.css";
import TrackList from "../TrackList/TrackList";
export default function SearchResults(props) {
  return (
    <div className="SearchResults">
      <h2>Results</h2>

      <TrackList
        searchResults={props.searchResults}
        onAdd={props.onAdd}
        isRemoval={false}
        onRemove={props.onRemove}
      />
    </div>
  );
}
