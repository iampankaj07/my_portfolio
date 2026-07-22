import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminMessages from './pages/admin/AdminMessages';
import AdminBlogs from './pages/admin/AdminBlogs';
import BlogForm from './pages/admin/BlogForm';
import AdminProjects from './pages/admin/AdminProjects';
import ProjectForm from './pages/admin/ProjectForm';
import AdminSkills from './pages/admin/AdminSkills';
import SkillForm from './pages/admin/SkillForm';
import AdminExperiences from './pages/admin/AdminExperiences';
import ExperienceForm from './pages/admin/ExperienceForm';
import AdminContacts from './pages/admin/AdminContacts';
import ContactForm from './pages/admin/ContactForm';
import AboutBioForm from './pages/admin/AboutBioForm';
import PageTransition from './components/ui/PageTransition';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import Footer from './components/Footer';
import AdminAnalytics from './pages/admin/AdminAnalytics';

// Home page component
function HomePage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
        <Route path="/blog/:id" element={<PageTransition><BlogDetailPage /></PageTransition>} />

        {/* Admin Routes */}
        <Route path="/admin" element={<PageTransition><AdminLogin /></PageTransition>} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <PageTransition><AdminDashboard /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute>
              <PageTransition><AdminAnalytics /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/messages"
          element={
            <ProtectedRoute>
              <PageTransition><AdminMessages /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Blog Routes */}
        <Route
          path="/admin/blogs"
          element={
            <ProtectedRoute>
              <PageTransition><AdminBlogs /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/blogs/new"
          element={
            <ProtectedRoute>
              <PageTransition><BlogForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/blogs/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><BlogForm /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Project Routes */}
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <PageTransition><AdminProjects /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects/new"
          element={
            <ProtectedRoute>
              <PageTransition><ProjectForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><ProjectForm /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Skills Routes */}
        <Route
          path="/admin/skills"
          element={
            <ProtectedRoute>
              <PageTransition><AdminSkills /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/skills/new"
          element={
            <ProtectedRoute>
              <PageTransition><SkillForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/skills/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><SkillForm /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* About / Contact Info Routes */}
        <Route
          path="/admin/about"
          element={
            <ProtectedRoute>
              <PageTransition><AdminContacts /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about/new"
          element={
            <ProtectedRoute>
              <PageTransition><ContactForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><ContactForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about-bio/new"
          element={
            <ProtectedRoute>
              <PageTransition><AboutBioForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/about-bio/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><AboutBioForm /></PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Experiences Routes */}
        <Route
          path="/admin/experiences"
          element={
            <ProtectedRoute>
              <PageTransition><AdminExperiences /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/experiences/new"
          element={
            <ProtectedRoute>
              <PageTransition><ExperienceForm /></PageTransition>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/experiences/:id/edit"
          element={
            <ProtectedRoute>
              <PageTransition><ExperienceForm /></PageTransition>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;