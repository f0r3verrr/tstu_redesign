import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import AdmissionPage from './pages/AdmissionPage';
import StudentsPage from './pages/StudentsPage';
import SciencePage from './pages/SciencePage';
import UniversityPage from './pages/UniversityPage';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1565c0', // Темно-синий
      light: '#42a5f5', // Светло-голубой
      dark: '#0d47a1', // Очень темно-синий
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1976d2', // Средний синий
      light: '#64b5f6',
      dark: '#115293',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <CssBaseline />
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/student" element={<StudentDashboardPage />} />
              <Route path="/admission" element={<AdmissionPage />} />
              <Route path="/students" element={<StudentsPage />} />
              <Route path="/science" element={<SciencePage />} />
              <Route path="/university" element={<UniversityPage />} />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
