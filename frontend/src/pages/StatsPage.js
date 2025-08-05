import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Container, List, ListItem, ListItemText } from '@mui/material';
import axios from 'axios';

function StatsPage() {
  const { code } = useParams();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/shorturls/${code}`);
        setStats(res.data);
      } catch (err) {
        alert('Could not load stats');
      }
    };
    fetchStats();
  }, [code]);

  if (!stats) return <Typography>Loading...</Typography>;

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Stats for {code}</Typography>
      <Typography>Original URL: {stats.original}</Typography>
      <Typography>Total Clicks: {stats.totalClicks}</Typography>
      <Typography>Expiry: {stats.expiry}</Typography>
      <List>
        {stats.clicks.map((click, idx) => (
          <ListItem key={idx}>
            <ListItemText primary={`Time: ${click.time}`} secondary={`Referrer: ${click.referrer}`} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default StatsPage;
