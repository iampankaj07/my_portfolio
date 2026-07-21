import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Blog from './components/Blog';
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
      <Blog />
      <Contact />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/messages"
          element={
            <ProtectedRoute>
              <AdminMessages />
            </ProtectedRoute>
          }
        />

        {/* Blog Routes */}
        <Route
          path="/admin/blogs"
          element={
            <ProtectedRoute>
              <AdminBlogs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/blogs/new"
          element={
            <ProtectedRoute>
              <BlogForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/blogs/:id/edit"
          element={
            <ProtectedRoute>
              <BlogForm />
            </ProtectedRoute>
          }
        />

        {/* Project Routes */}
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <AdminProjects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects/new"
          element={
            <ProtectedRoute>
              <ProjectForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/projects/:id/edit"
          element={
            <ProtectedRoute>
              <ProjectForm />
            </ProtectedRoute>
          }
        />

        {/* Skills Routes */}
        <Route
          path="/admin/skills"
          element={
            <ProtectedRoute>
              <AdminSkills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/skills/new"
          element={
            <ProtectedRoute>
              <SkillForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/skills/:id/edit"
          element={
            <ProtectedRoute>
              <SkillForm />
            </ProtectedRoute>
          }
        />

        {/* Contact Info Routes */}
        <Route
          path="/admin/contacts"
          element={
            <ProtectedRoute>
              <AdminContacts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contacts/new"
          element={
            <ProtectedRoute>
              <ContactForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/contacts/:id/edit"
          element={
            <ProtectedRoute>
              <ContactForm />
            </ProtectedRoute>
          }
        />

        {/* Experiences Routes */}
        <Route
          path="/admin/experiences"
          element={
            <ProtectedRoute>
              <AdminExperiences />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/experiences/new"
          element={
            <ProtectedRoute>
              <ExperienceForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/experiences/:id/edit"
          element={
            <ProtectedRoute>
              <ExperienceForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;