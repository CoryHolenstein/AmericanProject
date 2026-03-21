import React from 'react';
import {
  Box,
  Typography,
  Modal,
  IconButton,
  Chip,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Close, ThumbUp, ThumbDown } from '@mui/icons-material';

export default function PoliticianModal({ politician, open, onClose }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  if (!politician) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="politician-modal-title"
      aria-describedby="politician-modal-description"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: isMobile ? '90%' : '600px',
          maxHeight: '90vh',
          overflow: 'auto',
          bgcolor: 'background.paper',
          boxShadow: 24,
          borderRadius: 2,
        }}
      >
        {/* Modal Header */}
        <Box
          sx={{
            p: 3,
            bgcolor: politician.recommendation === 'for' ? '#4caf50' : '#f44336',
            color: 'white',
            position: 'relative',
          }}
        >
          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'white',
            }}
          >
            <Close />
          </IconButton>
          <Typography
            id="politician-modal-title"
            variant="h4"
            component="h2"
            sx={{
              fontFamily: '"Oswald", sans-serif',
              fontWeight: 'bold',
              mb: 1,
            }}
          >
            {politician.name}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip
              label={politician.position}
              sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white' }}
            />
            <Chip
              label={politician.state}
              sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white' }}
            />
            <Chip
              label={`Age ${politician.age}`}
              sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white' }}
            />
          </Box>
        </Box>

        {/* Modal Body */}
        <Box sx={{ p: 3 }}>
          {/* Recommendation Badge */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 3,
              p: 2,
              borderRadius: 1,
              bgcolor: politician.recommendation === 'for' ? '#e8f5e9' : '#ffebee',
            }}
          >
            {politician.recommendation === 'for' ? (
              <ThumbUp sx={{ fontSize: 28, color: '#4caf50', mr: 2 }} />
            ) : (
              <ThumbDown sx={{ fontSize: 28, color: '#f44336', mr: 2 }} />
            )}
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Oswald", sans-serif',
                fontWeight: 'bold',
                color: politician.recommendation === 'for' ? '#2e7d32' : '#c62828',
              }}
            >
              {politician.recommendation === 'for'
                ? 'RECOMMENDED - VOTE FOR'
                : 'NOT RECOMMENDED - VOTE OUT'}
            </Typography>
          </Box>

          {/* Why Section */}
          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Oswald", sans-serif',
              mb: 2,
              color: '#1a237e',
            }}
          >
            Why {politician.recommendation === 'for' ? 'Vote For' : 'Vote Against'}:
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontFamily: '"Montserrat", sans-serif',
              lineHeight: 1.8,
              fontSize: '1.05rem',
            }}
          >
            {politician.reason}
          </Typography>

          {/* Key Points */}
          <Typography
            variant="h6"
            sx={{
              fontFamily: '"Oswald", sans-serif',
              mb: 2,
              color: '#1a237e',
            }}
          >
            Key Points:
          </Typography>
          <List>
            {politician.keyPoints.map((point, index) => (
              <ListItem key={index} sx={{ py: 0.5 }}>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontFamily: '"Montserrat", sans-serif',
                        fontSize: '1rem',
                        color: '#333',
                      }}
                    >
                      • {point}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>

          {/* Action Button */}
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography
              variant="body2"
              sx={{
                fontFamily: '"Montserrat", sans-serif',
                color: '#666',
                fontStyle: 'italic',
              }}
            >
              {politician.recommendation === 'for'
                ? 'This candidate represents the change America needs.'
                : "It's time to vote this career politician out of office."}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
