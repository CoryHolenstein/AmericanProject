import React, { useState, useRef } from 'react';
import { AppBar, Toolbar, Tabs, Tab, Typography, Box } from '@mui/material';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import TakeActionSection from './components/TakeActionSection';
import ContactSection from './components/ContactSection';
import PoliticianModal from './components/PoliticianModal';
import { politiciansData } from './data/politiciansData';
import { topicsData } from './data/topicsData';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPolitician, setSelectedPolitician] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const takeActionRef = useRef(null);
  const contactRef = useRef(null);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    const refs = [homeRef, aboutRef, takeActionRef, contactRef];
    refs[newValue]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePoliticianClick = (politician) => {
    setSelectedPolitician(politician);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedPolitician(null), 200);
  };

  // Handle scroll spy to update active tab
  React.useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { ref: homeRef, index: 0 },
        { ref: aboutRef, index: 1 },
        { ref: takeActionRef, index: 2 },
        { ref: contactRef, index: 3 },
      ];

      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.ref.current && section.ref.current.offsetTop <= scrollPosition) {
          setActiveTab(section.index);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#e8eaed' }}>
      {/* Fixed Navigation */}
      <AppBar position="sticky" sx={{ bgcolor: '#1a237e' }}>
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              fontFamily: '"Oswald", sans-serif',
              letterSpacing: '1px',
            }}
          >
            AMERICAN REVIVAL
          </Typography>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            sx={{
              '& .MuiTab-root': {
                color: 'rgba(255, 255, 255, 0.7)',
                fontFamily: '"Oswald", sans-serif',
                '&.Mui-selected': {
                  color: '#fff',
                },
              },
            }}
          >
            <Tab label="HOME" />
            <Tab label="ABOUT" />
            <Tab label="TAKE ACTION" />
            <Tab label="CONTACT" />
          </Tabs>
        </Toolbar>
      </AppBar>

      {/* Page Sections */}
      <HomeSection sectionRef={homeRef} />
      <AboutSection sectionRef={aboutRef} topics={topicsData} />
      <TakeActionSection
        sectionRef={takeActionRef}
        politicians={politiciansData}
        onPoliticianClick={handlePoliticianClick}
      />
      <ContactSection sectionRef={contactRef} />

      {/* Politician Detail Modal */}
      <PoliticianModal
        politician={selectedPolitician}
        open={modalOpen}
        onClose={handleModalClose}
      />
    </Box>
  );
}

export default App;
