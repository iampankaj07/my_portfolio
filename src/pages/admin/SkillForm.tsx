import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { skillsAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function SkillForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        proficiency: 'Intermediate',
        icon: '',
    });
    const [loading, setLoading] = useState(!!id);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (id) {
            loadSkill();
        }
    }, [id]);

    const loadSkill = async () => {
        try {
            const skills = await skillsAdminService.getSkills();
            const skill = skills.find((s: any) => s.id === id);
            if (skill) {
                setFormData({
                    name: skill.name || '',
                    category: skill.category || '',
                    proficiency: skill.proficiency || 'Intermediate',
                    icon: skill.icon || '',
                });
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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
                await skillsAdminService.updateSkill(id, formData);
            } else {
                await skillsAdminService.addSkill(formData);
            }
            navigate('/admin/skills');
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
                        onClick={() => navigate('/admin/skills')}
                        className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">
                        {id ? 'Edit Skill' : 'New Skill'}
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
                                Skill Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g., React, JavaScript, Python"
                                required
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-stone-300 mb-2">
                                    Category
                                </label>
                                <input
                                    type="text"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="e.g., Frontend, Backend, DevOps"
                                    className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-300 mb-2">
                                    Proficiency Level *
                                </label>
                                <select
                                    name="proficiency"
                                    value={formData.proficiency}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                    <option value="Expert">Expert</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Icon (URL or emoji)
                            </label>
                            <input
                                type="text"
                                name="icon"
                                value={formData.icon}
                                onChange={handleChange}
                                placeholder="e.g., ⚛️ or https://icon-url.com"
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-stone-800 text-white font-semibold rounded-xl transition"
                            >
                                <FiSave size={20} />
                                {saving ? 'Saving...' : 'Save Skill'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/skills')}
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
