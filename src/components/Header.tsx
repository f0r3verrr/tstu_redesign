import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const LogoContainer = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  textDecoration: 'none',
  color: 'inherit',
}));

const LogoText = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  lineHeight: 1.2,
});

const LogoMain = styled(Typography)({
  fontSize: '1.5rem',
  fontWeight: 700,
  letterSpacing: '0.05em',
});

const LogoSub = styled(Typography)({
  fontSize: '0.75rem',
  fontWeight: 400,
  opacity: 0.9,
});

const LogoIcon = styled(Box)(({ theme }) => ({
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white',
  fontWeight: 700,
  fontSize: '1.5rem',
}));



const Header: React.FC = () => {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#1565c0',
        boxShadow: 'none',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        <LogoContainer to="/">
          <LogoIcon>T</LogoIcon>
          <LogoText>
            <LogoSub>Тамбовский государственный</LogoSub>
            <LogoMain>ТГТУ</LogoMain>
          </LogoText>
        </LogoContainer>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            <Button 
              component={Link} 
              to="/admission"
              sx={{
                color: 'white',
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                px: 2,
                py: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Поступающим
            </Button>
            <Button 
              component={Link} 
              to="/students"
              sx={{
                color: 'white',
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                px: 2,
                py: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Студентам
            </Button>
            <Button 
              component={Link} 
              to="/science"
              sx={{
                color: 'white',
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                px: 2,
                py: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Наука
            </Button>
            <Button 
              component={Link} 
              to="/university"
              sx={{
                color: 'white',
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                px: 2,
                py: 1,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Университет
            </Button>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton size="small" sx={{ color: 'white' }}>
              <FacebookIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <TwitterIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <PhoneIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <EmailIcon fontSize="small" />
            </IconButton>
          </Box>

          <Button 
            component={Link} 
            to="/student" 
            sx={{ 
              backgroundColor: (theme) => theme.palette.primary.dark,
              color: 'white',
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              py: 1,
              textDecoration: 'none',
              '&:hover': {
                backgroundColor: (theme) => theme.palette.primary.main,
              },
            }}
          >
            Личный кабинет
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
