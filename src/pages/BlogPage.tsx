import React from 'react';
import Header from '../components/Header';
import Blog from '../components/Blog';
import Footer from '../components/Footer';

export const BlogPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden relative">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-80 right-1/4 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <Header isDark={false} toggleTheme={() => {}} />
      
      <main className="relative z-10 pt-32 pb-16">
        <div className="container mx-auto px-4 text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-400 mb-4 tracking-tight">
            Engineering Insights
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-base md:text-lg">
            Thoughts, lessons learned, and deep-dives into modern web development, backend architectures, and developer systems.
          </p>
        </div>

        <Blog />
      </main>

      <Footer />
    </div>
  );
};

export default BlogPage;
