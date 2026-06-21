const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="Find emoji by keywords"
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      style={{
        width: '100%',
        padding: '12px',
        fontSize: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        marginBottom: '20px'
      }}
    />
  );
};

export default SearchBar;