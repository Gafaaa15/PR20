const EmojiCard = ({ emoji }) => {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      padding: '16px',
      textAlign: 'center',
      transition: 'transform 0.2s',
      cursor: 'pointer',
      backgroundColor: '#fff'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ fontSize: '48px' }}>{emoji.symbol}</div>
      <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
        {emoji.keywords.slice(0, 3).join(', ')}...
      </div>
    </div>
  );
};

export default EmojiCard;