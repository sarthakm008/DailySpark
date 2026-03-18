import { useState, useEffect } from 'react';
import QuoteCard from './components/QuoteCard';
import LikedQuotes from './components/LikedQuotes';
import SearchBar from './components/SearchBar';
import './App.css';

const API_URL = 'https://dummyjson.com/quotes/random';
const STORAGE_KEY = 'motivation_liked_quotes';

function App() {
  // ── Quote state ──────────────────────────────────────────────
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ── Liked quotes state ────────────────────────────────────────
  const [likedQuotes, setLikedQuotes] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // ── Search state ──────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');

  // ── Persist liked quotes to localStorage ─────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  // ── Fetch quote on mount ──────────────────────────────────────
  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      setQuote(data);
    } catch (err) {
      setError('Failed to fetch a quote. Please check your connection and try again.');
      setQuote(null);
    } finally {
      setLoading(false);
    }
  };

  // ── Like / Unlike toggle ──────────────────────────────────────
  const isLiked = quote
    ? likedQuotes.some((q) => q.id === quote.id)
    : false;

  const toggleLike = () => {
    if (!quote) return;
    if (isLiked) {
      setLikedQuotes((prev) => prev.filter((q) => q.id !== quote.id));
    } else {
      setLikedQuotes((prev) => {
        // Prevent duplicate by id
        if (prev.some((q) => q.id === quote.id)) return prev;
        return [quote, ...prev];
      });
    }
  };

  const removeLike = (idToRemove) => {
    setLikedQuotes((prev) => prev.filter((q) => q.id !== idToRemove));
  };

  // ── Filter liked quotes ────────────────────────────────────────
  const filteredLiked = likedQuotes.filter((q) => {
    const lower = searchQuery.toLowerCase();
    return (
      q.quote.toLowerCase().includes(lower) ||
      q.author.toLowerCase().includes(lower)
    );
  });

  return (
    <div className="app-wrapper">
      {/* ── Header ── */}
      <header className="app-header animate-fade-in-up">
        <div className="header-badge">✦ Daily Motivation</div>
        <h1 className="app-title">Daily<br /><span className="gradient-text">Spark</span></h1>
        <p className="app-subtitle">Fuel your day, one quote at a time.</p>
      </header>

      {/* ── Main Quote Card ── */}
      <main className="main-section animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <QuoteCard
          quote={quote}
          loading={loading}
          error={error}
          isLiked={isLiked}
          onNewQuote={fetchQuote}
          onToggleLike={toggleLike}
        />
      </main>

      {/* ── Liked Quotes Section ── */}
      {likedQuotes.length > 0 && (
        <section className="liked-section animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="liked-header">
            <h2 className="section-title">
              ❤️ Liked Quotes
              <span className="count-badge">{likedQuotes.length}</span>
            </h2>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
          <LikedQuotes
            quotes={filteredLiked}
            searchQuery={searchQuery}
            onRemove={removeLike}
          />
        </section>
      )}
    </div>
  );
}

export default App;
