import { useState, useEffect } from "react";
import { FaCalendar, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { fetchBlogPosts, BlogPost } from "../services/blogService";

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const data = await fetchBlogPosts();
        if (!data || data.length === 0) {
          setError("No blog posts available.");
        } else {
          setBlogPosts(data);
          setError(null);
        }
      } catch (error) {
        console.error("Error fetching blog posts:", error);
        setError("An error occurred while fetching blog posts.");
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (error) {
    return <h2 className="text-center text-red-500">{error}</h2>;
  }

  return (
    <section id="blog" className="py-12 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {blogPosts.length === 0 ? (
          <p className="text-center text-gray-500">No blog posts available.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post: any) => {
              // Safe fallbacks for date and readTime
              const displayDate = post.date || (post.createdAt ? (post.createdAt.seconds ? new Date(post.createdAt.seconds * 1000).toISOString().split('T')[0] : new Date(post.createdAt).toISOString().split('T')[0]) : new Date().toISOString().split('T')[0]);
              const displayReadTime = post.readTime || (post.content ? `${Math.max(1, Math.ceil(post.content.trim().split(/\s+/).length / 200))} min read` : '5 min read');

              return (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="bg-slate-800/40 border border-slate-700/60 rounded-xl overflow-hidden hover:border-cyan-500/50 hover:shadow-2xl transition-all duration-300 group block transform hover:-translate-y-1.5"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-xs text-slate-500 gap-4 mt-auto border-t border-slate-800/80 pt-4">
                      <div className="flex items-center gap-1.5">
                        <FaCalendar className="text-cyan-400" />
                        {displayDate}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaClock className="text-cyan-400" />
                        {displayReadTime}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
