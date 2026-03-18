import './QuoteCard.css';

function QuoteCard({ quote, loading, error, isLiked, onNewQuote, onToggleLike }) {
  return (
    <div className="quote-card glass animate-fade-in-up">
      {/* ── Decorative Top Bar ── */}
      <div className="card-accent-bar" />

      {/* ── Content Area ── */}
      <div className="card-body">
        {loading && (
          <div className="loading-state animate-fade-in">
            <div className="spinner" />
            <p className="loading-text">Fetching inspiration…</p>
          </div>
        )}

        {!loading && error && (
          <div className="error-state animate-fade-in">
            <span className="error-icon">⚠️</span>
            <p className="error-text">{error}</p>
          </div>
        )}

        {!loading && !error && quote && (
          <div className="quote-content animate-fade-in">
            <span className="quote-mark open">"</span>
            <blockquote className="quote-text">{quote.quote}</blockquote>
            <span className="quote-mark close">"</span>
            <div className="author-row">
              <span className="author-dash">—</span>
              <p className="quote-author">{quote.author}</p>
            </div>

          </div>
        )}

        {!loading && !error && !quote && (
          <div className="empty-state animate-fade-in">
            <span className="empty-icon">💭</span>
            <p className="empty-text">No quote available. Hit the button below!</p>
          </div>
        )}
      </div>

      {/* ── Action Buttons ── */}
      <div className="card-actions">
        <button
          className={`btn-like ${isLiked ? 'liked' : ''}`}
          onClick={onToggleLike}
          disabled={!quote || loading}
          aria-label={isLiked ? 'Unlike quote' : 'Like quote'}
          title={isLiked ? 'Remove from liked' : 'Add to liked'}
        >
          <span className="heart-icon">{isLiked ? '❤️' : '🤍'}</span>
          {isLiked ? 'Liked' : 'Like'}
        </button>

        <button
          className="btn-new"
          onClick={onNewQuote}
          disabled={loading}
          aria-label="Get new quote"
        >
          {loading ? (
            <>
              <span className="btn-spinner" />
              Loading…
            </>
          ) : (
            <>✨ New Quote</>
          )}
        </button>
      </div>
    </div>
  );
}

export default QuoteCard;
