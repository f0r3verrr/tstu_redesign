import React from 'react';
import { 
  Box, 
  Tabs, 
  Tab, 
  Container,
  Paper,
  Typography,
  Avatar,
  Grid
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ScheduleTab from '../components/ScheduleTab';
import GradesTab from '../components/GradesTab';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';

const StyledTabs = styled(Tabs)(({ theme }) => ({
  borderBottom: `2px solid ${theme.palette.primary.main}`,
  '& .MuiTab-root': {
    textTransform: 'none',
    fontWeight: 600,
    fontSize: '1rem',
    minHeight: 64,
    '&.Mui-selected': {
      color: theme.palette.primary.main,
    },
  },
  '& .MuiTabs-indicator': {
    height: 3,
    backgroundColor: theme.palette.primary.main,
  },
}));

const ProfileCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: 'white',
  marginBottom: theme.spacing(4),
}));

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ py: 4 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const StudentDashboardPage: React.FC = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Container maxWidth="xl">
        {/* Profile Header */}
        <ProfileCard elevation={4}>
          <Grid container spacing={3} alignItems="center">
            <Grid size={{ xs: 12, sm: 'auto' }}>
              <Avatar 
                sx={{ 
                  width: 80, 
                  height: 80, 
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  border: '3px solid white',
                }}
              >
                <PersonIcon sx={{ fontSize: 40 }} />
              </Avatar>
            </Grid>
            <Grid size={{ xs: 12, sm: 8, md: 9 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Иванов Иван Иванович
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.9, mb: 1 }}>
                Студент 2 курса
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SchoolIcon sx={{ fontSize: 20 }} />
                  <Typography variant="body2">
                    Факультет информационных технологий
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Группа: ИТ-21
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </ProfileCard>

        {/* Tabs */}
        <Paper elevation={2} sx={{ mb: 3 }}>
          <StyledTabs 
            value={value} 
            onChange={handleChange} 
            aria-label="student dashboard tabs"
            variant="fullWidth"
          >
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    Расписание
                  </Typography>
                </Box>
              } 
              {...a11yProps(0)} 
            />
            <Tab 
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    Оценки и баллы
                  </Typography>
                </Box>
              } 
              {...a11yProps(1)} 
            />
          </StyledTabs>
        </Paper>

        {/* Tab Panels */}
        <TabPanel value={value} index={0}>
          <ScheduleTab />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <GradesTab />
        </TabPanel>
      </Container>
    </Box>
  );
};

export default StudentDashboardPage;
