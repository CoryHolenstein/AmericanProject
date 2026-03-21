import React from 'react';
import { Box, Container, Typography, Grid, useTheme, useMediaQuery } from '@mui/material';
import PoliticianList from './PoliticianList';

export default function TakeActionSection({ sectionRef, politicians, onPoliticianClick }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const politiciansFor = politicians.filter((p) => p.recommendation === 'for');
  const politiciansAgainst = politicians.filter((p) => p.recommendation === 'against');

  return (
    <Box
      ref={sectionRef}
      sx={{
        minHeight: '100vh',
        py: 8,
        bgcolor: '#e8eaed',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant={isMobile ? 'h3' : 'h2'}
          align="center"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            mb: 2,
            color: '#1a237e',
            fontFamily: '"Oswald", sans-serif',
            letterSpacing: '2px',
          }}
        >
          TAKE ACTION
        </Typography>

        <Typography
          variant={isMobile ? 'h6' : 'h5'}
          align="center"
          sx={{
            mb: 6,
            color: '#666',
            maxWidth: '800px',
            mx: 'auto',
            fontFamily: '"Montserrat", sans-serif',
          }}
        >
          Know who to vote for and who to vote OUT. Click any name for details.
        </Typography>

        <Grid container spacing={4}>
          {/* Vote FOR List */}
          <Grid item xs={12} md={6}>
            <PoliticianList
              politicians={politiciansFor}
              recommendation="for"
              onPoliticianClick={onPoliticianClick}
            />
          </Grid>

          {/* Vote AGAINST List */}
          <Grid item xs={12} md={6}>
            <PoliticianList
              politicians={politiciansAgainst}
              recommendation="against"
              onPoliticianClick={onPoliticianClick}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
