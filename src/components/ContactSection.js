import React from 'react';
import { Box, Container, Typography, IconButton, useTheme, useMediaQuery } from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';

export default function ContactSection({ sectionRef }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      ref={sectionRef}
      sx={{
        minHeight: '50vh',
        py: 8,
        bgcolor: '#e8eaed',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant={isMobile ? 'h3' : 'h2'}
          align="center"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            mb: 4,
            color: '#1a237e',
            fontFamily: '"Oswald", sans-serif',
            letterSpacing: '2px',
          }}
        >
          JOIN THE MOVEMENT
        </Typography>

        <Typography
          variant={isMobile ? 'h6' : 'h5'}
          align="center"
          sx={{
            mb: 6,
            color: '#666',
            fontFamily: '"Montserrat", sans-serif',
          }}
        >
          Connect with us on social media
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
          <IconButton
            component="a"
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: '#3b5998',
              color: 'white',
              '&:hover': { bgcolor: '#2d4373', transform: 'scale(1.1)' },
              transition: 'all 0.3s',
              width: 64,
              height: 64,
            }}
          >
            <Facebook sx={{ fontSize: 32 }} />
          </IconButton>
          <IconButton
            component="a"
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: '#1DA1F2',
              color: 'white',
              '&:hover': { bgcolor: '#1a8cd8', transform: 'scale(1.1)' },
              transition: 'all 0.3s',
              width: 64,
              height: 64,
            }}
          >
            <Twitter sx={{ fontSize: 32 }} />
          </IconButton>
          <IconButton
            component="a"
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: '#E1306C',
              color: 'white',
              '&:hover': { bgcolor: '#c13584', transform: 'scale(1.1)' },
              transition: 'all 0.3s',
              width: 64,
              height: 64,
            }}
          >
            <Instagram sx={{ fontSize: 32 }} />
          </IconButton>
          <IconButton
            component="a"
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              bgcolor: '#0077b5',
              color: 'white',
              '&:hover': { bgcolor: '#005885', transform: 'scale(1.1)' },
              transition: 'all 0.3s',
              width: 64,
              height: 64,
            }}
          >
            <LinkedIn sx={{ fontSize: 32 }} />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}
