import React from 'react';
import { 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Typography, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails,
  Box,
  LinearProgress,
  Chip,
  Grid
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  border: `1px solid ${theme.palette.primary.light}`,
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: theme.spacing(0, 0, 2, 0),
    border: `2px solid ${theme.palette.primary.main}`,
  },
}));

const SummaryBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  paddingRight: theme.spacing(2),
}));

const GradeChip = styled(Chip)(({ theme, grade }: { theme?: any; grade: string }) => {
  let backgroundColor = theme.palette.grey[300];
  let color = theme.palette.text.primary;
  
  if (grade === 'Отлично' || grade === '5') {
    backgroundColor = '#4caf50';
    color = 'white';
  } else if (grade === 'Хорошо' || grade === '4') {
    backgroundColor = '#2196f3';
    color = 'white';
  } else if (grade === 'Удовлетворительно' || grade === '3') {
    backgroundColor = '#ff9800';
    color = 'white';
  } else if (grade === 'Неудовлетворительно' || grade === '2') {
    backgroundColor = '#f44336';
    color = 'white';
  } else if (grade === 'Зачтено') {
    backgroundColor = theme.palette.primary.main;
    color = 'white';
  }
  
  return {
    backgroundColor,
    color,
    fontWeight: 600,
    minWidth: 100,
  };
});

const StatsCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  textAlign: 'center',
}));

const grades = {
  '1 семестр': [
    { subject: 'Математический анализ', assessment: 'Экзамен', grade: 'Отлично', points: 95, maxPoints: 100 },
    { subject: 'Программирование', assessment: 'Экзамен', grade: 'Хорошо', points: 85, maxPoints: 100 },
    { subject: 'Физика', assessment: 'Зачет', grade: 'Зачтено', points: 80, maxPoints: 100 },
    { subject: 'История', assessment: 'Зачет', grade: 'Зачтено', points: 90, maxPoints: 100 },
    { subject: 'Английский язык', assessment: 'Зачет', grade: 'Зачтено', points: 88, maxPoints: 100 },
  ],
  '2 семестр': [
    { subject: 'Математический анализ', assessment: 'Экзамен', grade: 'Хорошо', points: 82, maxPoints: 100 },
    { subject: 'Программирование', assessment: 'Экзамен', grade: 'Отлично', points: 96, maxPoints: 100 },
    { subject: 'Английский язык', assessment: 'Зачет', grade: 'Зачтено', points: 85, maxPoints: 100 },
    { subject: 'Физкультура', assessment: 'Зачет', grade: 'Зачтено', points: 100, maxPoints: 100 },
    { subject: 'Базы данных', assessment: 'Экзамен', grade: 'Хорошо', points: 87, maxPoints: 100 },
  ],
};

const GradesTab: React.FC = () => {
  const calculateStats = () => {
    const allGrades = Object.values(grades).flat();
    const exams = allGrades.filter(g => g.assessment === 'Экзамен');
    const totalPoints = allGrades.reduce((sum, g) => sum + g.points, 0);
    const maxPoints = allGrades.reduce((sum, g) => sum + g.maxPoints, 0);
    const average = totalPoints / maxPoints * 100;
    const excellent = exams.filter(g => g.grade === 'Отлично').length;
    const good = exams.filter(g => g.grade === 'Хорошо').length;
    
    return { average, excellent, good, total: exams.length };
  };

  const stats = calculateStats();

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <SchoolIcon sx={{ fontSize: 32, color: 'primary.main' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 600, color: 'primary.main' }}>
          Оценки и баллы
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard elevation={3}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {stats.average.toFixed(1)}%
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Средний балл
            </Typography>
          </StatsCard>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard elevation={3} sx={{ backgroundColor: 'secondary.main' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {stats.excellent}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Отличных оценок
            </Typography>
          </StatsCard>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard elevation={3} sx={{ backgroundColor: 'primary.light' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {stats.good}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Хороших оценок
            </Typography>
          </StatsCard>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatsCard elevation={3} sx={{ backgroundColor: 'primary.dark' }}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              {stats.total}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Всего экзаменов
            </Typography>
          </StatsCard>
        </Grid>
      </Grid>

      {/* Grades by Semester */}
      {Object.entries(grades).map(([semester, semesterGrades]) => {
        const semesterPoints = semesterGrades.reduce((sum, g) => sum + g.points, 0);
        const semesterMax = semesterGrades.reduce((sum, g) => sum + g.maxPoints, 0);
        const semesterAvg = (semesterPoints / semesterMax * 100).toFixed(1);

        return (
          <StyledAccordion key={semester} defaultExpanded={semester === '1 семестр'}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />}
              aria-controls={`panel-${semester}-content`}
              id={`panel-${semester}-header`}
            >
              <SummaryBox>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <StarIcon sx={{ color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                    {semester}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Средний балл: <strong>{semesterAvg}%</strong>
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Баллов: <strong>{semesterPoints}/{semesterMax}</strong>
                  </Typography>
                </Box>
              </SummaryBox>
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer component={Paper} elevation={2}>
                <Table sx={{ minWidth: 650 }} aria-label="grades table">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: 'primary.main' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }}>Предмет</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }}>Тип контроля</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }} align="center">Баллы</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 600 }} align="center">Оценка</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {semesterGrades.map((row, index) => (
                      <TableRow 
                        key={row.subject}
                        sx={{ 
                          '&:nth-of-type(even)': { backgroundColor: 'action.hover' },
                          '&:hover': { backgroundColor: 'primary.light', color: 'white' },
                        }}
                      >
                        <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {row.grade === 'Отлично' && <CheckCircleIcon sx={{ fontSize: 18, color: '#4caf50' }} />}
                            {row.subject}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={row.assessment} 
                            size="small" 
                            sx={{ 
                              backgroundColor: row.assessment === 'Экзамен' ? 'error.light' : 'info.light',
                              color: row.assessment === 'Экзамен' ? 'error.dark' : 'info.dark',
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                              {row.points} / {row.maxPoints}
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={(row.points / row.maxPoints) * 100} 
                              sx={{ 
                                height: 8, 
                                borderRadius: 4,
                                backgroundColor: 'grey.200',
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: row.points >= 90 ? '#4caf50' : row.points >= 75 ? '#2196f3' : '#ff9800',
                                },
                              }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <GradeChip label={row.grade} grade={row.grade} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </StyledAccordion>
        );
      })}
    </Box>
  );
};

export default GradesTab;
