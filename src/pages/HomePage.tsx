import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  CardActions, 
  Button, 
  Grid,
  Paper 
} from '@mui/material';
import { styled } from '@mui/material/styles';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';

const HeroSection = styled(Box)(({ theme }) => ({
  position: 'relative',
  minHeight: '600px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, rgba(21, 101, 192, 0.95) 0%, rgba(13, 71, 161, 0.98) 50%, rgba(21, 101, 192, 0.95) 100%),
               radial-gradient(circle at 20% 50%, rgba(66, 165, 245, 0.3) 0%, transparent 50%),
               radial-gradient(circle at 80% 80%, rgba(13, 71, 161, 0.4) 0%, transparent 50%)`,
  backgroundSize: 'cover, cover, cover',
  backgroundPosition: 'center, center, center',
  color: 'white',
  textAlign: 'center',
  padding: theme.spacing(8, 2),
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(13, 71, 161, 0.5) 100%)',
    pointerEvents: 'none',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '80px',
    background: 'white',
    clipPath: 'polygon(0 60px, 100% 0, 100% 100%, 0 100%)',
    zIndex: 1,
  },
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontSize: '3.5rem',
  fontWeight: 700,
  marginBottom: theme.spacing(4),
  lineHeight: 1.2,
  [theme.breakpoints.down('md')]: {
    fontSize: '2.5rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '2rem',
  },
}));

const CTACard = styled(Card)(({ theme }) => ({
  minHeight: '200px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(3),
  cursor: 'pointer',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  backgroundColor: theme.palette.primary.dark,
  color: 'white',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
  },
  '&.light': {
    backgroundColor: theme.palette.primary.light,
  },
  '&.medium': {
    backgroundColor: theme.palette.primary.main,
  },
}));

const CTACardIcon = styled(Box)(({ theme }) => ({
  fontSize: '3rem',
  marginBottom: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const news = [
  { id: 1, title: 'День открытых дверей в ТГТУ', content: 'Приглашаем абитуриентов и их родителей на День открытых дверей, который состоится 15 декабря в главном корпусе университета.' },
  { id: 2, title: 'Студенты ТГТУ стали победителями олимпиады по программированию', content: 'Команда нашего университета заняла первое место на всероссийской олимпиаде по программированию.' },
  { id: 3, title: 'Новая научная лаборатория', content: 'В ТГТУ открылась новая лаборатория по изучению искусственного интеллекта.' },
];

const announcements = [
  { id: 1, title: 'Изменение в расписании', content: 'Внимание! 10 декабря лекция по физике переносится в аудиторию 301.' },
  { id: 2, title: 'Собрание старост', content: 'Собрание старост всех групп состоится 12 декабря в 15:00 в актовом зале.' },
];

const events = [
  { id: 1, title: 'Конференция "Цифровые технологии в образовании"', date: '20-22 декабря' },
  { id: 2, title: 'Новогодний бал', date: '25 декабря' },
];

const HomePage: React.FC = () => {
  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <HeroTitle variant="h1">
              Образование. Инновации.
              <br />
              Будущее.
            </HeroTitle>
          </Box>
          
          <Grid container spacing={3} sx={{ mt: 6, position: 'relative', zIndex: 2 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <CTACard className="dark">
                <CTACardIcon>
                  <BarChartIcon sx={{ fontSize: '3rem' }} />
                </CTACardIcon>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  ПОСЛЕДНИЕ НОВОСТИ
                </Typography>
                <Typography variant="body2" sx={{ textAlign: 'center', opacity: 0.9 }}>
                  Следите за актуальными событиями университета
                </Typography>
              </CTACard>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <CTACard className="medium">
                <CTACardIcon>
                  <SettingsIcon sx={{ fontSize: '3rem' }} />
                </CTACardIcon>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  УСЛУГИ
                </Typography>
                <Typography variant="body2" sx={{ textAlign: 'center', opacity: 0.9 }}>
                  Образовательные программы и научные проекты
                </Typography>
              </CTACard>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <CTACard className="light">
                <CTACardIcon>
                  <RequestQuoteIcon sx={{ fontSize: '3rem' }} />
                </CTACardIcon>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  ПОСТУПИТЬ
                </Typography>
                <Typography variant="body2" sx={{ textAlign: 'center', opacity: 0.9 }}>
                  Узнайте о правилах приема и подайте документы
                </Typography>
              </CTACard>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Content Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {/* News Section */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
              Новости
            </Typography>
            <Grid container spacing={3}>
              {news.map((item) => (
                <Grid size={{ xs: 12, sm: 6 }} key={item.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h5" component="div" sx={{ mb: 2, fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ mb: 1.5 }} color="text.secondary">
                        {item.content}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small" color="primary">Подробнее</Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Announcements and Events Section */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
              <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Объявления
              </Typography>
              {announcements.map((item) => (
                <Card key={item.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.content}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Paper>

            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                События
              </Typography>
              {events.map((item) => (
                <Card key={item.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.date}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HomePage;