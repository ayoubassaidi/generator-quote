import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch a random quote
  const fetchQuote = async () => {
    setLoading(true);
    setError(null);

    try {
      // Try the primary API first
      const response = await fetch('https://talaikis.com/api/quotes/random/');
      
      if (!response.ok) {
        throw new Error('Primary API failed');
      }

      const data = await response.json();
      setQuote(data.quote);
      setAuthor(data.author);
      setLoading(false);
    } catch (error) {
      // If primary API fails, try the fallback API
      try {
        const fallbackResponse = await fetch('https://quote-garden.herokuapp.com/api/v3/quotes/random');
        const fallbackData = await fallbackResponse.json();
        
        if (fallbackData.data && fallbackData.data.length > 0) {
          setQuote(fallbackData.data[0].quoteText);
          setAuthor(fallbackData.data[0].quoteAuthor);
        } else {
          throw new Error('Fallback API returned no data');
        }
        setLoading(false);
      } catch (fallbackError) {
        // If both APIs fail, use a default quote
        setQuote('Setting goals is the first step in turning the invisible into the visible.');
        setAuthor('Tony Robbins');
        setError('Unable to fetch new quotes. Showing default quote.');
        setLoading(false);
      }
    }
  };

  // Fetch a quote when the component mounts
  useEffect(() => {
    fetchQuote();
  }, []);

  // Handle the "New Quote" button click
  const handleNewQuote = () => {
    fetchQuote();
  };

  return (
    <div className="App">
      <div className="quote-container">
        <div className="header">
          <h1>Quote Generator</h1>
        </div>

        <div className="quote-content">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <>
              <div className="quote-text">
                <p>"{quote}"</p>
              </div>
              <div className="quote-author">
                <p>{author}</p>
              </div>
            </>
          )}

          {error && (
            <div className="error-message">
              <small>{error}</small>
            </div>
          )}
        </div>

        <div className="button-container">
          <button 
            onClick={handleNewQuote} 
            className="new-quote-btn"
            disabled={loading}
          >
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
