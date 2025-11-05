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
  Chip,
  Box,
  Card,
  CardContent
} from '@mui/material';
import { styled } from '@mui/material/styles';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RoomIcon from '@mui/icons-material/Room';

const ScheduleCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  border: `1px solid ${theme.palette.primary.light}`,
  '&:hover': {
    boxShadow: theme.shadows[4],
    transform: 'translateY(-2px)',
    transition: 'all 0.3s ease',
  },
}));

const TimeCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  fontWeight: 600,
  minWidth: 120,
  borderRight: `2px solid ${theme.palette.primary.dark}`,
}));

const DayCell = styled(TableCell)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderLeft: `1px solid ${theme.palette.divider}`,
  minHeight: 100,
  verticalAlign: 'top',
}));

const SubjectCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.light,
  color: 'white',
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  marginBottom: theme.spacing(1),
  '&.lecture': {
    backgroundColor: theme.palette.primary.main,
  },
  '&.practice': {
    backgroundColor: theme.palette.secondary.main,
  },
  '&.lab': {
    backgroundColor: theme.palette.primary.dark,
  },
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  color: 'white',
  fontWeight: 600,
  fontSize: '0.75rem',
  height: 24,
}));

const schedule = [
  { 
    time: '08:00 - 09:35', 
    monday: { subject: 'Математический анализ', type: 'Лекция', classroom: 'а. 301', teacher: 'Иванов И.И.' }, 
    tuesday: null, 
    wednesday: { subject: 'Физика', type: 'Практика', classroom: 'а. 205', teacher: 'Петров П.П.' }, 
    thursday: null, 
    friday: { subject: 'История', type: 'Лекция', classroom: 'а. 410', teacher: 'Сидоров С.С.' } 
  },
  { 
    time: '09:50 - 11:25', 
    monday: { subject: 'Математический анализ', type: 'Практика', classroom: 'а. 302', teacher: 'Иванов И.И.' }, 
    tuesday: { subject: 'Программирование', type: 'Лекция', classroom: 'а. 101', teacher: 'Кузнецов К.К.' }, 
    wednesday: null, 
    thursday: { subject: 'Программирование', type: 'Практика', classroom: 'а. 102', teacher: 'Кузнецов К.К.' }, 
    friday: null 
  },
  { 
    time: '11:40 - 13:15', 
    monday: null, 
    tuesday: { subject: 'Программирование', type: 'Лабораторная', classroom: 'а. 102', teacher: 'Кузнецов К.К.' }, 
    wednesday: { subject: 'Физика', type: 'Лекция', classroom: 'а. 205', teacher: 'Петров П.П.' }, 
    thursday: null, 
    friday: null 
  },
  { 
    time: '13:30 - 15:05', 
    monday: { subject: 'Английский язык', type: 'Практика', classroom: 'а. 501', teacher: 'Смирнова С.С.' }, 
    tuesday: null, 
    wednesday: null, 
    thursday: { subject: 'Физкультура', type: 'Практика', classroom: 'спортзал', teacher: 'Волков В.В.' }, 
    friday: null 
  },
];

const daysOfWeek = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'];
const dayColors = [
  { bg: '#e3f2fd', text: '#1565c0' },
  { bg: '#e1f5fe', text: '#0277bd' },
  { bg: '#e0f7fa', text: '#00838f' },
  { bg: '#e0f2f1', text: '#00695c' },
  { bg: '#f3e5f5', text: '#7b1fa2' },
];

const ScheduleTab: React.FC = () => {
  const getTypeClass = (type: string) => {
    if (type === 'Лекция') return 'lecture';
    if (type === 'Практика') return 'practice';
    if (type === 'Лабораторная') return 'lab';
    return '';
  };

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <AccessTimeIcon sx={{ fontSize: 32, color: 'primary.main' }} />
        <Typography variant="h4" component="h2" sx={{ fontWeight: 600, color: 'primary.main' }}>
          Расписание занятий
        </Typography>
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table sx={{ minWidth: 1200 }} aria-label="schedule table">
          <TableHead>
            <TableRow>
              <TimeCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTimeIcon sx={{ fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Время
                  </Typography>
                </Box>
              </TimeCell>
              {daysOfWeek.map((day, index) => (
                <TableCell 
                  key={day}
                  sx={{
                    backgroundColor: dayColors[index].bg,
                    color: dayColors[index].text,
                    fontWeight: 600,
                    textAlign: 'center',
                    py: 2,
                  }}
                >
                  {day}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {schedule.map((row) => (
              <TableRow key={row.time}>
                <TimeCell>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {row.time}
                  </Typography>
                </TimeCell>
                {[row.monday, row.tuesday, row.wednesday, row.thursday, row.friday].map((day, index) => (
                  <DayCell key={index}>
                    {day && (
                      <SubjectCard className={getTypeClass(day.type)}>
                        <Typography 
                          variant="subtitle2" 
                          sx={{ 
                            fontWeight: 600, 
                            mb: 1,
                            fontSize: '0.95rem',
                          }}
                        >
                          {day.subject}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <RoomIcon sx={{ fontSize: 14 }} />
                          <Typography variant="caption" sx={{ opacity: 0.9 }}>
                            {day.classroom}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <StyledChip label={day.type} size="small" />
                          {day.teacher && (
                            <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.7rem' }}>
                              {day.teacher}
                            </Typography>
                          )}
                        </Box>
                      </SubjectCard>
                    )}
                  </DayCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Legend */}
      <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="body2" sx={{ fontWeight: 600, mr: 1 }}>
          Легенда:
        </Typography>
        <Chip 
          label="Лекция" 
          size="small" 
          sx={{ 
            backgroundColor: 'primary.main', 
            color: 'white',
            fontWeight: 600,
          }} 
        />
        <Chip 
          label="Практика" 
          size="small" 
          sx={{ 
            backgroundColor: 'secondary.main', 
            color: 'white',
            fontWeight: 600,
          }} 
        />
        <Chip 
          label="Лабораторная" 
          size="small" 
          sx={{ 
            backgroundColor: 'primary.dark', 
            color: 'white',
            fontWeight: 600,
          }} 
        />
      </Box>
    </Box>
  );
};

export default ScheduleTab;
