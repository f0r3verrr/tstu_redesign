import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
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
import { Link } from 'react-router-dom';
import PeopleIcon from '@mui/icons-material/People';
import BookIcon from '@mui/icons-material/Book';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import SportsIcon from '@mui/icons-material/Sports';
import EventIcon from '@mui/icons-material/Event';
import SupportIcon from '@mui/icons-material/Support';

const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: 'white',
  padding: theme.spacing(8, 2),
  textAlign: 'center',
  marginBottom: theme.spacing(6),
}));

const ServiceCard = styled(Card)(({ theme }) => ({
  height: '100%',
  border: `2px solid ${theme.palette.primary.light}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

const StudentsPage: React.FC = () => {
  const services = [
    {
      icon: <BookIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Электронная библиотека',
      description: 'Доступ к учебным материалам, научным журналам и электронным книгам',
      link: '#',
    },
    {
      icon: <LibraryBooksIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Расписание занятий',
      description: 'Актуальное расписание, изменения и уведомления',
      link: '/student',
    },
    {
      icon: <EventIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Студенческие мероприятия',
      description: 'Конференции, конкурсы, фестивали и культурные события',
      link: '#',
    },
    {
      icon: <SportsIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Спортивные секции',
      description: 'Футбол, баскетбол, волейбол, плавание и другие виды спорта',
      link: '#',
    },
    {
      icon: <SupportIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Психологическая поддержка',
      description: 'Консультации и помощь в решении учебных и личных вопросов',
      link: '#',
    },
    {
      icon: <PeopleIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
      title: 'Студенческое самоуправление',
      description: 'Студенческий совет, профсоюз и волонтерские организации',
      link: '#',
    },
  ];

  const resources = [
    'Личный кабинет студента',
    'Электронный деканат',
    'Система дистанционного обучения',
    'Библиотечный каталог',
    'Портал дипломных работ',
    'Студенческий портал',
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <PeopleIcon sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
            Студентам ТГТУ
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, maxWidth: 800, mx: 'auto' }}>
            Все необходимое для успешной учебы и студенческой жизни
          </Typography>
        </Container>
      </HeroSection>

      <Container maxWidth="lg">
        {/* Основные сервисы */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Основные сервисы
          </Typography>
          <Grid container spacing={3}>
            {services.map((service, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <ServiceCard>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>
                      {service.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {service.description}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                    <Button 
                      size="small" 
                      color="primary" 
                      component={service.link === '/student' ? Link : 'a'}
                      to={service.link === '/student' ? service.link : undefined}
                      href={service.link !== '/student' ? service.link : undefined}
                    >
                      Перейти
                    </Button>
                  </CardActions>
                </ServiceCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Полезные ресурсы */}
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h5" component="h3" sx={{ fontWeight: 600, mb: 3, color: 'primary.main' }}>
                Полезные ресурсы
              </Typography>
              <List>
                {resources.map((resource, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <Chip 
                          label={index + 1} 
                          size="small" 
                          sx={{ 
                            backgroundColor: 'primary.main',
                            color: 'white',
                            fontWeight: 600,
                            minWidth: 32,
                          }} 
                        />
                      </ListItemIcon>
                      <ListItemText 
                        primary={resource}
                        primaryTypographyProps={{ fontWeight: 500 }}
                      />
                    </ListItem>
                    {index < resources.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                background: `linear-gradient(135deg, ${({ theme }: any) => theme.palette.primary.main} 0%, ${({ theme }: any) => theme.palette.primary.dark} 100%)`,
                color: 'white',
              }}
            >
              <Typography variant="h5" component="h3" sx={{ fontWeight: 600, mb: 3 }}>
                Быстрый доступ
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  component={Link}
                  to="/student"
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
                  Личный кабинет
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.9)',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Расписание занятий
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.9)',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Электронная библиотека
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default StudentsPage;

