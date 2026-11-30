function SearchBar({ search, setSearch, selectedCategory, setSelectedCategory, categories = [] }) {
  const allCategories = ['ALL', ...categories];

  return (
    <div className="search-filter-container">
      <input
        type="text"
        className="search-input"
        placeholder="SEARCH ARMORY REQUISITIONS..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="category-buttons">
        {allCategories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;