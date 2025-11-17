import { useState } from 'react';
import './App.css'
import { Header } from './components/Header/Header'
import { Navigation } from './components/Navigation/Navigation';
import { Navigate, Route, Routes } from 'react-router-dom';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { SkillsPage } from './pages/SkillsPage';
import { LanguagePage } from './pages/LanguagePage';
import { ContactPage } from './pages/ContactPage';
import { personalInfo } from './data/cvData';
import { AllPage } from './pages/AllPage';


export const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };


  return (
    <>

      <div className={`app-container ${darkMode ? "dark" : "light"}`}>
        <div className='header'>
          <Header
            fullNme={personalInfo.fullNme}
            position={personalInfo.position}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode} />
        </div>

        <div className='contact-info '>
          <ContactPage />
        </div>


        <Navigation />

        <div className='page-content'>
          <Routes>
            <Route path="/"  element={<Navigate to="/experience" />}/>
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/languages" element={<LanguagePage />} />
            <Route path="/all" element={<AllPage />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

