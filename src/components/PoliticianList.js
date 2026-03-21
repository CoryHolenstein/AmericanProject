import React from 'react';
import {
  Paper,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Chip,
  Divider,
} from '@mui/material';
import { ThumbUp, ThumbDown } from '@mui/icons-material';

export default function PoliticianList({ politicians, recommendation, onPoliticianClick }) {
  const isFor = recommendation === 'for';
  const bgColor = isFor ? '#e8f5e9' : '#ffebee';
  const borderColor = isFor ? '#4caf50' : '#f44336';
  const iconColor = isFor ? '#4caf50' : '#f44336';
  const titleColor = isFor ? '#2e7d32' : '#c62828';
  const hoverColor = isFor ? '#c8e6c9' : '#ffcdd2';

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        bgcolor: bgColor,
        borderTop: `4px solid ${borderColor}`,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        {isFor ? (
          <ThumbUp sx={{ fontSize: 32, color: iconColor, mr: 2 }} />
        ) : (
          <ThumbDown sx={{ fontSize: 32, color: iconColor, mr: 2 }} />
        )}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 'bold',
            fontFamily: '"Oswald", sans-serif',
            color: titleColor,
          }}
        >
          {isFor ? 'VOTE FOR' : 'VOTE OUT'}
        </Typography>
      </Box>
      <Typography variant="body1" sx={{ mb: 2, fontFamily: '"Montserrat", sans-serif' }}>
        {isFor ? 'Fresh faces fighting for real change' : 'Career politicians who need to go'}
      </Typography>
      <List>
        {politicians.map((politician, index) => (
          <React.Fragment key={politician.id}>
            {index > 0 && <Divider />}
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => onPoliticianClick(politician)}
                sx={{
                  '&:hover': {
                    bgcolor: hoverColor,
                  },
                  py: 2,
                }}
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: '"Montserrat", sans-serif',
                          fontWeight: 700,
                          color: '#1a237e',
                        }}
                      >
                        {politician.name}
                      </Typography>
                      <Chip
                        label={`Age ${politician.age}`}
                        size="small"
                        sx={{ bgcolor: borderColor, color: 'white' }}
                      />
                    </Box>
                  }
                  secondary={
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: '"Montserrat", sans-serif',
                        mt: 0.5,
                      }}
                    >
                      {politician.position} • {politician.state}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          </React.Fragment>
        ))}
      </List>
    </Paper>
  );
}
