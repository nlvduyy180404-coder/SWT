import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CoursePath from './pages/CoursePath';
import LessonScreen from './pages/LessonScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with Main Navbar Layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:courseId" element={<CoursePath />} />
        </Route>

        {/* Focus Mode Routes (No Navbar) */}
        <Route path="/lesson/:lessonId" element={<LessonScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
