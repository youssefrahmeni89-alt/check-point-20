import React from "react";

function Filter({ setSearchTitle, setSearchRating }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search by title"
        onChange={(e) => setSearchTitle(e.target.value)}
      />
      <input
        type="number"
        min="0"
        max="5"
        placeholder="Min rating"
        onChange={(e) => setSearchRating(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;
