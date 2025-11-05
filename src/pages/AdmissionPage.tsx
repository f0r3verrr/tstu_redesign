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
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DescriptionIcon from '@mui/icons-material/Description';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import InfoIcon from '@mui/icons-material/Info';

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

const StepCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.palette.primary.light,
  color: 'white',
  textAlign: 'center',
  minHeight: 200,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

const AdmissionPage: React.FC = () => {
  const specialties = [
    { name: 'Информационные технологии', code: '09.03.01', places: 120 },
    { name: 'Прикладная информатика', code: '09.03.03', places: 80 },
    { name: 'Машиностроение', code: '15.03.01', places: 100 },
    { name: 'Электроэнергетика', code: '13.03.02', places: 60 },
    { name: 'Экономика', code: '38.03.01', places: 90 },
    { name: 'Менеджмент', code: '38.03.02', places: 70 },
  ];

  const documents = [
    'Документ, удостоверяющий личность и гражданство',
    'Документ об образовании (оригинал или копия)',
    'Фотографии 3x4 (4 шт.)',
    'Медицинская справка по форме 086-у',
    'Справка о прививках',
    'Копия страхового медицинского полиса',
  ];

  const steps = [
    { number: 1, title: 'Подача документов', description: 'Прием документов с 20 июня по 25 июля' },
    { number: 2, title: 'Вступительные испытания', description: 'Экзамены и собеседования с 26 июля по 5 августа' },
    { number: 3, title: 'Результаты', description: 'Публикация списков рекомендованных к зачислению' },
    { number: 4, title: 'Зачисление', description: 'Подача оригиналов документов и зачисление' },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <SchoolIcon sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
            Поступающим в ТГТУ
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, maxWidth: 800, mx: 'auto' }}>
            Откройте для себя мир возможностей в техническом образовании
          </Typography>
        </Container>
      </HeroSection>

      <Container maxWidth="lg">
        {/* Направления подготовки */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Направления подготовки
          </Typography>
          <Grid container spacing={3}>
            {specialties.map((specialty, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <InfoCard>
                  <CardContent>
                    <Chip 
                      label={specialty.code} 
                      size="small" 
                      sx={{ 
                        mb: 2, 
                        backgroundColor: 'primary.main',
                        color: 'white',
                        fontWeight: 600,
                      }} 
                    />
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                      {specialty.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                      <Typography variant="body2" color="text.secondary">
                        Бюджетных мест: <strong>{specialty.places}</strong>
                      </Typography>
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary">
                      Подробнее
                    </Button>
                  </CardActions>
                </InfoCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Этапы поступления */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Этапы поступления
          </Typography>
          <Grid container spacing={3}>
            {steps.map((step, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <StepCard elevation={3}>
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '1.2rem',
                    }}
                  >
                    {step.number}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    {step.description}
                  </Typography>
                </StepCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Документы и контакты */}
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <DescriptionIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Необходимые документы
                </Typography>
              </Box>
              <List>
                {documents.map((doc, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <CheckCircleIcon sx={{ color: 'primary.main' }} />
                      </ListItemIcon>
                      <ListItemText primary={doc} />
                    </ListItem>
                    {index < documents.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={3} sx={{ p: 3, backgroundColor: 'primary.main', color: 'white' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <InfoIcon sx={{ fontSize: 32 }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Контакты приемной комиссии
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon />
                  <Typography variant="body1">
                    <strong>Телефон:</strong> +7 (4752) 63-01-12
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon />
                  <Typography variant="body1">
                    <strong>Email:</strong> admission@tstu.ru
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <CalendarTodayIcon />
                  <Typography variant="body1">
                    <strong>Режим работы:</strong> Пн-Пт: 9:00 - 18:00
                  </Typography>
                </Box>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Адрес: г. Тамбов, ул. Советская, 106, каб. 101
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 3,
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  },
                }}
              >
                Подать документы онлайн
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AdmissionPage;

