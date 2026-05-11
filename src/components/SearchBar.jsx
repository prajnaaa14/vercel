import '../styles/SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange, placeholder = 'Search...' }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search posts"
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default SearchBar;
