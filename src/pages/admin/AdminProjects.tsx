import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectAdminService } from '../../services/adminDataService';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';

interface Project {
    id: string;
    title?: string;
    description?: string;
    technologies?: string[];
    demo?: string;
    github?: string;
    createdAt?: any;
}

export default function AdminProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            setLoading(true);
            const data = await projectAdminService.getProjects();
            setProjects(data as Project[]);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await projectAdminService.deleteProject(id);
                setProjects(projects.filter((p) => p.id !== id));
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-stone-950 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                        >
                            <FiArrowLeft size={24} />
                        </button>
                        <h1 className="text-3xl font-bold text-white">Projects</h1>
                    </div>
                    <button
                        onClick={() => navigate('/admin/projects/new')}
                        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/10 text-white rounded-xl transition"
                    >
                        <FiPlus size={20} /> Add Project
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-stone-400">Loading projects...</div>
                ) : projects.length === 0 ? (
                    <div className="text-center text-stone-400">No projects yet. Create one!</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-stone-900/60 backdrop-blur-md rounded-2xl p-6 border border-stone-800/60 shadow-lg hover:border-stone-700 transition"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-white">{project.title || 'Untitled'}</h3>
                                        <p className="text-stone-400 text-sm mt-1">{Array.isArray(project.technologies) ? project.technologies.join(', ') : ''}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => navigate(`/admin/projects/${project.id}/edit`)}
                                            className="p-2 hover:bg-orange-600/20 rounded-xl text-orange-400 hover:text-orange-300 transition"
                                        >
                                            <FiEdit2 size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id)}
                                            className="p-2 hover:bg-red-600/20 rounded-xl text-red-400 hover:text-red-300 transition"
                                        >
                                            <FiTrash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-stone-300 text-sm line-clamp-2">{project.description}</p>
                                {project.demo && (
                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-400 hover:text-orange-300 text-sm mt-3 inline-block"
                                    >
                                        View Project →
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
