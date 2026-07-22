import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { experienceAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function ExperienceForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        duration: '',
        description: '',
        technologies: '',
    });
    const [loading, setLoading] = useState(!!id);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (id) {
            loadExperience();
        }
    }, [id]);

    const loadExperience = async () => {
        try {
            const experiences = await experienceAdminService.getExperiences();
            const exp = experiences.find((e: any) => e.id === id);
            if (exp) {
                setFormData({
                    title: exp.title || '',
                    company: exp.company || '',
                    duration: exp.duration || '',
                    description: exp.description || '',
                    technologies: exp.technologies || '',
                });
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            if (id) {
                await experienceAdminService.updateExperience(id, formData);
            } else {
                await experienceAdminService.addExperience(formData);
            }
            navigate('/admin/experiences');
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
                        onClick={() => navigate('/admin/experiences')}
                        className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">
                        {id ? 'Edit Experience' : 'New Experience'}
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
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g., Senior Developer"
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Company *
                            </label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="e.g., Tech Company Inc."
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Duration *
                            </label>
                            <input
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                placeholder="e.g., Jan 2020 - Dec 2022"
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Technologies Used
                            </label>
                            <input
                                type="text"
                                name="technologies"
                                value={formData.technologies}
                                onChange={handleChange}
                                placeholder="e.g., React, Node.js, MongoDB"
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter job description and responsibilities"
                                required
                                rows={6}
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
                                {saving ? 'Saving...' : 'Save Experience'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/experiences')}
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
