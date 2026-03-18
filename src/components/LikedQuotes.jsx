import './LikedQuotes.css';

function LikedQuotes({ quotes, searchQuery, onRemove }) {
  if (quotes.length === 0 && searchQuery) {
    return (
      <div className="liked-empty animate-fade-in">
        <span>🔍</span>
        <p>No liked quotes match "<strong>{searchQuery}</strong>"</p>
      </div>
    );
  }

  if (quotes.length === 0) {
    return (
      <div className="liked-empty animate-fade-in">
        <span>💜</span>
        <p>Like a quote above to see it here!</p>
      </div>
    );
  }

  return (
    <ul className="liked-list">
      {quotes.map((quote, index) => (
        <li
          key={quote._id}
          className="liked-item glass animate-fade-in-up"
          style={{ animationDelay: `${index * 0.06}s` }}
        >
          <div className="liked-item-bar" />
          <div className="liked-item-body">
            <p className="liked-quote-text">"{quote.quote}"</p>
            <p className="liked-quote-author">— {quote.author}</p>
          </div>
          <button
            className="btn-remove"
            onClick={() => onRemove(quote.id)}
            aria-label="Remove quote"
            title="Remove from liked"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default LikedQuotes;
