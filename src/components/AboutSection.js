import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Search } from '@mui/icons-material';

export default function AboutSection({ sectionRef, topics }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [aboutSubTab, setAboutSubTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAboutSubTabChange = (event, newValue) => {
    setAboutSubTab(newValue);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  // Filter topics based on search query
  const filteredTopics = useMemo(
    () =>
      topics.filter(
        (topic) =>
          topic.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          topic.title.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [searchQuery, topics]
  );

  // Get current topic
  const currentTopic = useMemo(
    () => filteredTopics[aboutSubTab] || filteredTopics[0],
    [filteredTopics, aboutSubTab]
  );

  // Reset to first filtered topic when filtered topics change
  useEffect(() => {
    if (filteredTopics.length > 0 && aboutSubTab >= filteredTopics.length) {
      setAboutSubTab(0);
    } else if (filteredTopics.length === 0) {
      setAboutSubTab(0);
    }
  }, [filteredTopics, aboutSubTab]);

  return (
    <Box
      ref={sectionRef}
      sx={{
        minHeight: '100vh',
        py: 8,
        bgcolor: '#f0f2f5',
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
          ABOUT OUR VISION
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
          We believe in transparency, accountability, and leadership that puts America first.
          Here's what we stand for:
        </Typography>

        {/* Search Bar */}
        <Box sx={{ mb: 3, maxWidth: '600px', mx: 'auto' }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search topics... (e.g., energy, healthcare, taxes)"
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
              sx: { fontFamily: '"Montserrat", sans-serif' },
            }}
          />
        </Box>

        <Paper elevation={3} sx={{ p: 3, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 3 }}>
          {/* Tabs */}
          <Box sx={{ minWidth: isMobile ? '100%' : '200px', flexShrink: 0 }}>
            <Tabs
              orientation={isMobile ? 'horizontal' : 'vertical'}
              variant="scrollable"
              value={aboutSubTab}
              onChange={handleAboutSubTabChange}
              sx={{
                borderRight: isMobile ? 0 : 1,
                borderBottom: isMobile ? 1 : 0,
                borderColor: 'divider',
                '& .MuiTab-root': {
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  fontFamily: '"Montserrat", sans-serif',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  minHeight: '48px',
                },
              }}
            >
              {filteredTopics.map((topic) => (
                <Tab key={topic.id} label={topic.label} />
              ))}
            </Tabs>
          </Box>

          {/* Content Area */}
          <Box sx={{ flex: 1 }}>
            {currentTopic ? (
              <Box sx={{ p: 3 }}>
                <Typography
                  variant="h4"
                  gutterBottom
                  sx={{
                    fontWeight: 'bold',
                    fontFamily: '"Oswald", sans-serif',
                    color: '#1a237e',
                  }}
                >
                  {currentTopic.title}
                </Typography>
                {currentTopic.content.map((paragraph, idx) => (
                  <Typography
                    key={idx}
                    variant="body1"
                    paragraph
                    sx={{
                      fontSize: isMobile ? '0.9rem' : '1.1rem',
                      lineHeight: 1.7,
                      fontFamily: '"Montserrat", sans-serif',
                      color: paragraph.startsWith('•') ? '#333' : '#555',
                      fontWeight: paragraph.startsWith('•') ? 200 : 100,
                      pl: paragraph.startsWith('•') ? 1 : 0,
                    }}
                  >
                      
                    {paragraph}
                  </Typography>
                ))}
              </Box>
            ) : filteredTopics.length === 0 ? (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  No topics found matching "{searchQuery}"
                </Typography>
              </Box>
            ) : (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  Select a topic from the list
                </Typography>
              </Box>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
