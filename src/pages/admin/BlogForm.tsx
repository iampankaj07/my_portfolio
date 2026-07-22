import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function BlogForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        author: '',
        category: '',
        image: '',
        readTime: '',
    });
    const [loading, setLoading] = useState(!!id);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (id) {
            loadBlog();
        }
    }, [id]);

    const loadBlog = async () => {
        try {
            const blogs = await blogAdminService.getBlogs();
            const blog = blogs.find((b: any) => b.id === id);
            if (blog) {
                setFormData({
                    title: blog.title || '',
                    content: blog.content || '',
                    author: blog.author || '',
                    category: blog.category || '',
                    image: blog.image || '',
                    readTime: blog.readTime || '',
                });
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        // Auto-generate fields to keep the public feed high-quality
        const words = formData.content.trim().split(/\s+/).length;
        const autoReadTime = formData.readTime.trim() || (Math.max(1, Math.ceil(words / 200)) + " min read");
        
        // Strip markdown or HTML if any, and extract excerpt
        const plainText = formData.content.replace(/[#*`_]/g, '');
        const autoExcerpt = plainText.substring(0, 140).trim() + (plainText.length > 140 ? '...' : '');
        
        const autoDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const fallbackImage = formData.image.trim() || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80';

        const submitData = {
            ...formData,
            image: fallbackImage,
            excerpt: autoExcerpt,
            readTime: autoReadTime,
            date: autoDate
        };

        try {
            if (id) {
                // If editing, preserve the original date if it exists
                const blogs = await blogAdminService.getBlogs();
                const existing = blogs.find((b: any) => b.id === id);
                if (existing && existing.date) {
                    submitData.date = existing.date;
                }
                await blogAdminService.updateBlog(id, submitData);
            } else {
                await blogAdminService.addBlog(submitData);
            }
            navigate('/admin/blogs');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-stone-950 flex items-center justify-center">
                <div className="text-stone-400">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-950 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/admin/blogs')}
                        className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">
                        {id ? 'Edit Blog' : 'New Blog'}
                    </h1>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-stone-900/60 backdrop-blur-md rounded-2xl p-6 border border-stone-800/60 shadow-lg space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter blog title"
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Author *
                            </label>
                            <input
                                type="text"
                                name="author"
                                value={formData.author}
                                onChange={handleChange}
                                placeholder="Enter author name"
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-stone-300 mb-2">
                                    Category
                                </label>
                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="e.g., Technology, Programming"
                                    className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-300 mb-2">
                                    Image URL
                                </label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/image.jpg"
                                    className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-300 mb-2">
                                    Read Time
                                </label>
                                <input
                                    type="text"
                                    name="readTime"
                                    value={formData.readTime}
                                    onChange={handleChange}
                                    placeholder="e.g., 5 min read"
                                    className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Content *
                            </label>
                            <textarea
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                placeholder="Enter blog content"
                                required
                                rows={10}
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-stone-800 text-white font-semibold rounded-xl transition"
                            >
                                <FiSave size={20} />
                                {saving ? 'Saving...' : 'Save Blog'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/blogs')}
                                className="px-6 py-2 bg-stone-800 hover:bg-slate-600 text-white font-semibold rounded-xl transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
