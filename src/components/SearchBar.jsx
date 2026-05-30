import './SearchBar.css';

const CATEGORIES = [
  { value: '', label: 'Tümü' },
  { value: 'sosyal', label: '🌐 Sosyal' },
  { value: 'email', label: '📧 E-posta' },
  { value: 'banka', label: '🏦 Banka' },
  { value: 'alisveris', label: '🛒 Alışveriş' },
  { value: 'is', label: '💼 İş' },
  { value: 'oyun', label: '🎮 Oyun' },
  { value: 'diger', label: '📁 Diğer' },
];

export default function SearchBar({ searchTerm, onSearchChange, categoryFilter, onCategoryChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          id="search-passwords"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Site adı ile ara..."
          className="search-input"
        />
        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => onSearchChange('')}
            title="Temizle"
            id="clear-search-btn"
          >
            ✕
          </button>
        )}
      </div>

      <div className="category-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            className={`filter-chip ${categoryFilter === cat.value ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
