import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { projectAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function ProjectForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        technologies: '',
        image: '',
        demo: '',
        github: '',
    });
    const [loading, setLoading] = useState(!!id);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [bulkJson, setBulkJson] = useState('');
    const [bulkLoading, setBulkLoading] = useState(false);

    useEffect(() => {
        if (id) {
            loadProject();
        }
    }, [id]);

    const loadProject = async () => {
        try {
            const projects: any = await projectAdminService.getProjects();
            const project: any = projects.find((p: any) => p.id === id);
            if (project) {
                const p: any = project;
                setFormData({
                    title: p.title || '',
                    description: p.description || '',
                    technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : (p.technology || ''),
                    image: p.image || '',
                    demo: p.demo || p.link || '',
                    github: p.github || '',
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
            // Convert comma-separated technologies string to array
            const dataToSave = {
                ...formData,
                technologies: formData.technologies
                    .split(',')
                    .map((t: string) => t.trim())
                    .filter((t: string) => t.length > 0),
            };
            if (id) {
                await projectAdminService.updateProject(id, dataToSave);
            } else {
                await projectAdminService.addProject(dataToSave);
            }
            navigate('/admin/projects');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-slate-400">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/admin/projects')}
                        className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">
                        {id ? 'Edit Project' : 'New Project'}
                    </h1>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-lg">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter project title"
                                required
                                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter project description"
                                required
                                rows={4}
                                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Technologies * <span className="text-slate-500 font-normal">(comma-separated)</span>
                                </label>
                                <input
                                    type="text"
                                    name="technologies"
                                    value={formData.technologies}
                                    onChange={handleChange}
                                    placeholder="e.g., React, Node.js, Firebase"
                                    required
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Image URL
                                </label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://example.com/image.jpg"
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Demo Link
                                </label>
                                <input
                                    type="url"
                                    name="demo"
                                    value={formData.demo}
                                    onChange={handleChange}
                                    placeholder="https://example.com"
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    GitHub Link
                                </label>
                                <input
                                    type="url"
                                    name="github"
                                    value={formData.github}
                                    onChange={handleChange}
                                    placeholder="https://github.com/..."
                                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition"
                            >
                                <FiSave size={20} />
                                {saving ? 'Saving...' : 'Save Project'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/projects')}
                                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </form>

                {/* Bulk JSON uploader */}
                <div className="mt-8 bg-slate-800 rounded-lg p-6 border border-slate-700">
                    <h2 className="text-xl font-semibold text-white mb-4">Bulk add projects (JSON)</h2>
                    <p className="text-sm text-slate-400 mb-2">Paste an array of project objects (same shape as your projects list) and click import.</p>
                    <textarea
                        value={bulkJson}
                        onChange={(e) => setBulkJson(e.target.value)}
                        rows={8}
                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                        placeholder='[ { "id": "13", "title": "New Project", "description": "...", "image": "...", "technologies": ["..."], "github": "", "demo": "" } ]'
                    />
                    <div className="flex gap-4 pt-4">
                        <button
                            onClick={async () => {
                                setBulkLoading(true);
                                setError('');
                                try {
                                    const parsed = JSON.parse(bulkJson);
                                    if (!Array.isArray(parsed)) {
                                        throw new Error('JSON must be an array of project objects');
                                    }
                                    const results = await projectAdminService.bulkAddProjects(parsed);
                                    const failed = results.filter(r => !r.success);
                                    const succeeded = results.filter(r => r.success);
                                    if (failed.length > 0) {
                                        setError(`${failed.length} items failed to import. First error: ${failed[0].error}`);
                                    } else {
                                        setBulkJson('');
                                        navigate('/admin/projects');
                                    }
                                } catch (err: any) {
                                    setError(err.message || 'Failed to import projects');
                                } finally {
                                    setBulkLoading(false);
                                }
                            }}
                            disabled={bulkLoading}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition"
                        >
                            {bulkLoading ? 'Importing...' : 'Import JSON'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
