import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCalendar, FiClock, FiUser, FiThumbsUp, FiThumbsDown } from 'react-icons/fi';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fetchBlogPostById, submitBlogFeedback, BlogPost } from '../services/blogService';
import PageTransition from '../components/ui/PageTransition';
import { analyticsService } from '../services/analyticsService';

export const BlogDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Feedback state
    const [submittingFeedback, setSubmittingFeedback] = useState(false);
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState('');

    useEffect(() => {
        const loadBlogData = async () => {
            if (!id) return;
            try {
                const fetchedPost = await fetchBlogPostById(id);
                if (fetchedPost) {
                    setPost(fetchedPost);
                    // Track blog read event
                    analyticsService.trackEvent('blog_read', {
                        blogId: fetchedPost.id,
                        blogTitle: fetchedPost.title
                    });
                } else {
                    setError('Blog post not found.');
                }
            } catch (err: any) {
                console.error(err);
                setError('Failed to load blog post details.');
            } finally {
                setLoading(false);
            }
        };

        loadBlogData();
    }, [id]);

    const handleFeedback = async (helpful: boolean) => {
        if (!id || submittingFeedback || feedbackSubmitted) return;

        setSubmittingFeedback(true);
        try {
            await submitBlogFeedback(id, helpful);
            setFeedbackSubmitted(true);
            setFeedbackMessage(helpful ? 'Thank you! We are glad you found it helpful.' : 'Thank you for your feedback! We will work to improve.');
        } catch (err) {
            console.error('Failed to submit feedback:', err);
            // Graceful fallback
            setFeedbackSubmitted(true);
            setFeedbackMessage('Thank you for your feedback!');
        } finally {
            setSubmittingFeedback(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6">
                <h2 className="text-2xl font-bold text-red-400 mb-4">{error || 'Post not found'}</h2>
                <button 
                    onClick={() => navigate('/blog')}
                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-lg transition-colors"
                >
                    <FiArrowLeft /> Back to Blogs
                </button>
            </div>
        );
    }

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
                <Header isDark={false} toggleTheme={() => {}} />

                <main className="container mx-auto px-4 md:px-6 pt-28 pb-20 max-w-4xl">
                    {/* Back Navigation */}
                    <button 
                        onClick={() => navigate('/blog')}
                        className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors group animate-fade-in"
                    >
                        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Articles
                    </button>

                    {/* Blog Detail Card */}
                    <article className="bg-slate-800/40 border border-slate-700/60 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl mb-12">
                        {post.image && (
                            <div className="w-full h-72 md:h-[400px] overflow-hidden relative">
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                            </div>
                        )}

                        <div className="p-6 md:p-10">
                            {/* Metadata */}
                            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 mb-6">
                                <span className="flex items-center gap-1.5"><FiCalendar className="text-cyan-400" /> {post.date}</span>
                                <span className="flex items-center gap-1.5"><FiClock className="text-cyan-400" /> {post.readTime}</span>
                                {post.author && <span className="flex items-center gap-1.5"><FiUser className="text-cyan-400" /> {post.author}</span>}
                            </div>

                            {/* Title */}
                            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                                {post.title}
                            </h1>

                            {/* Content */}
                            <div className="text-slate-300 leading-relaxed text-base md:text-lg space-y-6 whitespace-pre-wrap border-t border-slate-700/50 pt-8">
                                {post.content || post.excerpt}
                            </div>
                        </div>
                    </article>

                    {/* Helpful Insight Feedback Poll (Replaced Reviews) */}
                    <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-md text-center max-w-xl mx-auto">
                        {!feedbackSubmitted ? (
                            <>
                                <h3 className="text-lg md:text-xl font-bold text-white mb-6">
                                    Was this article helpful?
                                </h3>
                                <div className="flex justify-center items-center gap-4">
                                    <button 
                                        onClick={() => handleFeedback(true)}
                                        disabled={submittingFeedback}
                                        className="flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900/60 hover:bg-cyan-500/20 hover:border-cyan-500/50 border border-slate-700/60 rounded-xl text-slate-200 hover:text-cyan-400 font-medium transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                                    >
                                        <FiThumbsUp /> Yes, helpful
                                    </button>
                                    <button 
                                        onClick={() => handleFeedback(false)}
                                        disabled={submittingFeedback}
                                        className="flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-900/60 hover:bg-rose-500/20 hover:border-rose-500/50 border border-slate-700/60 rounded-xl text-slate-200 hover:text-rose-400 font-medium transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                                    >
                                        <FiThumbsDown /> No
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="py-4 animate-fade-in">
                                <p className="text-base md:text-lg font-semibold text-cyan-400">
                                    {feedbackMessage}
                                </p>
                            </div>
                        )}
                    </section>
                </main>

                <Footer />
            </div>
        </PageTransition>
    );
};

export default BlogDetailPage;
