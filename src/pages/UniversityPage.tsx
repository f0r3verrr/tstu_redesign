import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import BusinessIcon from '@mui/icons-material/Business';
import HistoryIcon from '@mui/icons-material/History';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PublicIcon from '@mui/icons-material/Public';

const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: 'white',
  padding: theme.spacing(8, 2),
  textAlign: 'center',
  marginBottom: theme.spacing(6),
}));

const InfoCard = styled(Card)(({ theme }) => ({
  height: '100%',
  border: `2px solid ${theme.palette.primary.light}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

const StatCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
  color: 'white',
  minHeight: 150,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
}));

const UniversityPage: React.FC = () => {
  const stats = [
    { number: '1958', label: 'Год основания', icon: <HistoryIcon sx={{ fontSize: 40 }} /> },
    { number: '8000+', label: 'Студентов', icon: <GroupsIcon sx={{ fontSize: 40 }} /> },
    { number: '500+', label: 'Преподавателей', icon: <EmojiEventsIcon sx={{ fontSize: 40 }} /> },
    { number: '50+', label: 'Направлений подготовки', icon: <BusinessIcon sx={{ fontSize: 40 }} /> },
  ];

  const faculties = [
    { name: 'Факультет информационных технологий', dean: 'Декан: Иванов И.И.' },
    { name: 'Машиностроительный факультет', dean: 'Декан: Петров П.П.' },
    { name: 'Факультет энергетики', dean: 'Декан: Сидоров С.С.' },
    { name: 'Экономический факультет', dean: 'Декан: Кузнецов К.К.' },
    { name: 'Факультет гуманитарных наук', dean: 'Декан: Смирнова С.С.' },
    { name: 'Факультет естественных наук', dean: 'Декан: Волков В.В.' },
  ];

  const history = [
    { year: '1958', event: 'Основание Тамбовского политехнического института' },
    { year: '1993', event: 'Преобразование в Тамбовский государственный технический университет' },
    { year: '2005', event: 'Открытие новых направлений подготовки' },
    { year: '2015', event: 'Получение статуса опорного университета региона' },
    { year: '2020', event: 'Внедрение современных образовательных технологий' },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <BusinessIcon sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
            Тамбовский государственный технический университет
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, maxWidth: 800, mx: 'auto' }}>
            Ведущий технический университет Центрального Черноземья
          </Typography>
        </Container>
      </HeroSection>

      <Container maxWidth="lg">
        {/* Статистика */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Университет в цифрах
          </Typography>
          <Grid container spacing={3}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <StatCard elevation={3}>
                  <Box sx={{ mb: 2 }}>
                    {stat.icon}
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                    {stat.number}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    {stat.label}
                  </Typography>
                </StatCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* История и факультеты */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <HistoryIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  История университета
                </Typography>
              </Box>
              <List>
                {history.map((item, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <Chip 
                          label={item.year} 
                          size="small" 
                          sx={{ 
                            backgroundColor: 'primary.main',
                            color: 'white',
                            fontWeight: 600,
                            minWidth: 80,
                          }} 
                        />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item.event}
                        primaryTypographyProps={{ fontWeight: 500 }}
                      />
                    </ListItem>
                    {index < history.length - 1 && <Divider sx={{ my: 1 }} />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <GroupsIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Факультеты
                </Typography>
              </Box>
              <List>
                {faculties.map((faculty, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <BusinessIcon sx={{ color: 'primary.main' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={faculty.name}
                        secondary={faculty.dean}
                        primaryTypographyProps={{ fontWeight: 600 }}
                      />
                    </ListItem>
                    {index < faculties.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>

        {/* Контакты */}
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            background: `linear-gradient(135deg, ${({ theme }: any) => theme.palette.primary.main} 0%, ${({ theme }: any) => theme.palette.primary.dark} 100%)`,
            color: 'white',
          }}
        >
          <Typography variant="h5" component="h3" sx={{ fontWeight: 600, mb: 3 }}>
            Контактная информация
          </Typography>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationOnIcon />
                  <Typography variant="body1">
                    <strong>Адрес:</strong> 392000, г. Тамбов, ул. Советская, 106
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon />
                  <Typography variant="body1">
                    <strong>Телефон:</strong> +7 (4752) 63-01-12
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon />
                  <Typography variant="body1">
                    <strong>Email:</strong> info@tstu.ru
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PublicIcon />
                  <Typography variant="body1">
                    <strong>Сайт:</strong> www.tstu.ru
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Режим работы приемной комиссии:
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Понедельник - Пятница: 9:00 - 18:00
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }}>
                  Суббота: 9:00 - 14:00
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9, mb: 2 }}>
                  Воскресенье: выходной
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    },
                  }}
                >
                  Связаться с нами
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default UniversityPage;

