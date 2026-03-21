import React from 'react';
import { Box, Container, Typography, useTheme, useMediaQuery } from '@mui/material';

export default function HomeSection({ sectionRef }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      ref={sectionRef}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
        color: 'white',
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        <Box textAlign="center">
          <Typography
            variant={isMobile ? 'h2' : 'h1'}
            gutterBottom
            sx={{
              fontWeight: 900,
              mb: 4,
              textShadow: '3px 3px 6px rgba(0,0,0,0.4)',
              fontFamily: '"Bebas Neue", sans-serif',
              letterSpacing: '3px',
              fontSize: isMobile ? '3.5rem' : '6rem',
            }}
          >
            ARE YOU READY TO TAKE BACK AMERICA?
          </Typography>
          <Typography
            variant={isMobile ? 'h5' : 'h3'}
            sx={{
              mb: 4,
              lineHeight: 1.6,
              maxWidth: '900px',
              mx: 'auto',
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 700,
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            It's time for change. Real change.
          </Typography>
          <Typography
            variant={isMobile ? 'h6' : 'h4'}
            sx={{
              mb: 2,
              maxWidth: '800px',
              mx: 'auto',
              opacity: 0.95,
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
            }}
          >
            Vote for young politicians who represent the future
          </Typography>
          <Typography
            variant={isMobile ? 'h6' : 'h4'}
            sx={{
              mb: 2,
              maxWidth: '800px',
              mx: 'auto',
              opacity: 0.95,
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
            }}
          >
            End the era of career politicians
          </Typography>
          <Typography
            variant={isMobile ? 'h6' : 'h4'}
            sx={{
              maxWidth: '800px',
              mx: 'auto',
              opacity: 0.95,
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: 600,
            }}
          >
            Demand single-allegiance leadership - NO dual citizens in office
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
