import { useState } from 'react';
import { emojis } from './data/emojis';
import SearchBar from './components/SearchBar';
import EmojiCard from './components/EmojiCard';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmojis = emojis.filter(emoji =>
    emoji.keywords.some(keyword =>
      keyword.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '8px' }}>Emoji Finder</h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '24px' }}>
        Find emoji by keywords
      </p>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: '16px',
        marginTop: '20px'
      }}>
        {filteredEmojis.map((emoji, idx) => (
          <EmojiCard key={idx} emoji={emoji} />
        ))}
      </div>
      
      {filteredEmojis.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>No emojis found 😢</p>
      )}
    </div>
  );
}

export default App;