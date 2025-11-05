import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  Paper,
  Chip,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ScienceIcon from '@mui/icons-material/Science';
import BuildIcon from '@mui/icons-material/Build';
import SchoolIcon from '@mui/icons-material/School';
import ArticleIcon from '@mui/icons-material/Article';

const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: 'white',
  padding: theme.spacing(8, 2),
  textAlign: 'center',
  marginBottom: theme.spacing(6),
}));

const ResearchCard = styled(Card)(({ theme }) => ({
  height: '100%',
  border: `2px solid ${theme.palette.primary.light}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

const LabCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
  color: 'white',
  minHeight: 200,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
}));

const SciencePage: React.FC = () => {
  const researchAreas = [
    {
      title: 'Искусственный интеллект и машинное обучение',
      description: 'Разработка интеллектуальных систем и алгоритмов машинного обучения',
      image: 'https://via.placeholder.com/400x200?text=AI+Research',
    },
    {
      title: 'Энергетика и энергосбережение',
      description: 'Исследования в области альтернативных источников энергии',
      image: 'https://via.placeholder.com/400x200?text=Energy',
    },
    {
      title: 'Материаловедение',
      description: 'Создание новых материалов с улучшенными свойствами',
      image: 'https://via.placeholder.com/400x200?text=Materials',
    },
    {
      title: 'Биотехнологии',
      description: 'Разработка биотехнологических процессов и продуктов',
      image: 'https://via.placeholder.com/400x200?text=Biotech',
    },
    {
      title: 'Информационные технологии',
      description: 'Разработка программного обеспечения и IT-решений',
      image: 'https://via.placeholder.com/400x200?text=IT',
    },
    {
      title: 'Экология и охрана окружающей среды',
      description: 'Исследования экологических проблем и их решений',
      image: 'https://via.placeholder.com/400x200?text=Ecology',
    },
  ];

  const laboratories = [
    {
      name: 'Лаборатория нанотехнологий',
      director: 'Проф. Иванов И.И.',
      focus: 'Наноматериалы и нанотехнологии',
    },
    {
      name: 'Лаборатория робототехники',
      director: 'Проф. Петров П.П.',
      focus: 'Автоматизация и робототехника',
    },
    {
      name: 'Лаборатория энергетики',
      director: 'Проф. Сидоров С.С.',
      focus: 'Альтернативная энергетика',
    },
    {
      name: 'Лаборатория биотехнологий',
      director: 'Проф. Кузнецов К.К.',
      focus: 'Биотехнологические процессы',
    },
  ];

  const achievements = [
    { year: '2024', count: 156, label: 'Публикаций в научных журналах' },
    { year: '2024', count: 23, label: 'Патентов и изобретений' },
    { year: '2024', count: 45, label: 'Грантов и проектов' },
    { year: '2024', count: 12, label: 'Международных конференций' },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <ScienceIcon sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
            Наука в ТГТУ
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, maxWidth: 800, mx: 'auto' }}>
            Передовые исследования и инновационные разработки
          </Typography>
        </Container>
      </HeroSection>

      <Container maxWidth="lg">
        {/* Достижения */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Научные достижения
          </Typography>
          <Grid container spacing={3}>
            {achievements.map((achievement, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    background: `linear-gradient(135deg, ${({ theme }: any) => theme.palette.primary.main} 0%, ${({ theme }: any) => theme.palette.primary.dark} 100%)`,
                    color: 'white',
                  }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                    {achievement.count}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                    {achievement.year}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    {achievement.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Направления исследований */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Направления исследований
          </Typography>
          <Grid container spacing={3}>
            {researchAreas.map((area, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <ResearchCard>
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      background: `linear-gradient(135deg, ${({ theme }: any) => theme.palette.primary.light} 0%, ${({ theme }: any) => theme.palette.primary.main} 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                    }}
                  >
                    {area.title}
                  </CardMedia>
                  <CardContent>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 2 }}>
                      {area.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {area.description}
                    </Typography>
                  </CardContent>
                  <Box sx={{ p: 2, pt: 0 }}>
                    <Button size="small" color="primary">
                      Подробнее
                    </Button>
                  </Box>
                </ResearchCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Научные лаборатории */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 600, mb: 4, color: 'primary.main' }}>
            Научные лаборатории
          </Typography>
          <Grid container spacing={3}>
            {laboratories.map((lab, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <LabCard elevation={3}>
                  <Box>
                    <BuildIcon sx={{ fontSize: 40, mb: 2 }} />
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {lab.name}
                    </Typography>
                    <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.3)' }} />
                    <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                      <strong>Руководитель:</strong> {lab.director}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      {lab.focus}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      mt: 2,
                      backgroundColor: 'white',
                      color: 'primary.main',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      },
                    }}
                  >
                    Узнать больше
                  </Button>
                </LabCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Дополнительная информация */}
        <Paper elevation={3} sx={{ p: 4, backgroundColor: 'primary.light', color: 'white' }}>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <ArticleIcon sx={{ fontSize: 32 }} />
                <Typography variant="h5" component="h3" sx={{ fontWeight: 600 }}>
                  Публикации и патенты
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ opacity: 0.9, mb: 2 }}>
                Наши ученые публикуют результаты исследований в ведущих международных журналах 
                и получают патенты на изобретения. Университет активно участвует в международных 
                научных проектах и конференциях.
              </Typography>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  },
                }}
              >
                Посмотреть публикации
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <SchoolIcon sx={{ fontSize: 80, opacity: 0.5 }} />
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default SciencePage;

