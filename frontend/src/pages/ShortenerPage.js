import React, { useState } from 'react';
import { TextField, Button, Typography, Container } from '@mui/material';
import axios from 'axios';

function ShortenerPage() {
  const [url, setUrl] = useState('');
  const [shortLink, setShortLink] = useState('');
  const [expiry, setExpiry] = useState('');

  const handleShorten = async () => {
    try {
      const res = await axios.post('http://localhost:3001/shorturls', { url });
      setShortLink(res.data.shortLink);
      setExpiry(res.data.expiry);
    } catch (err) {
      alert('Error shortening URL');
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <TextField
        variant="outlined"
        fullWidth
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        sx={{ mt: 2 }}
      />
      <Button variant="contained" onClick={handleShorten} sx={{ mt: 2 }}>
        Shorten
      </Button>
      {shortLink && (
        <div style={{ marginTop: '20px' }}>
          <Typography>
            Short Link: <a href={shortLink} target="_blank" rel="noopener noreferrer">{shortLink}</a>
          </Typography>
          <Typography>Expires at: {expiry}</Typography>
          <Typography>
            View Stats: <a href={`/stats/${shortLink.split('/').pop()}`} target="_blank" rel="noopener noreferrer">Stats Page</a>
          </Typography>
        </div>
      )}
    </Container>
  );
}

export default ShortenerPage;
