import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { experienceAdminService } from '../../services/adminDataService';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';

interface Experience {
    id: string;
    title?: string;
    company?: string;
    duration?: string;
    description?: string;
}

export default function AdminExperiences() {
    const [experiences, setExperiences] = useState<Experience[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadExperiences();
    }, []);

    const loadExperiences = async () => {
        try {
            setLoading(true);
            const data = await experienceAdminService.getExperiences();
            setExperiences(data as Experience[]);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this experience?')) {
            try {
                await experienceAdminService.deleteExperience(id);
                setExperiences(experiences.filter((e) => e.id !== id));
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
                        <h1 className="text-3xl font-bold text-white">Experiences</h1>
                    </div>
                    <button
                        onClick={() => navigate('/admin/experiences/new')}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl transition"
                    >
                        <FiPlus size={20} /> Add Experience
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-stone-400">Loading experiences...</div>
                ) : experiences.length === 0 ? (
                    <div className="text-center text-stone-400">No experiences yet. Create one!</div>
                ) : (
                    <div className="space-y-4">
                        {experiences.map((exp) => (
                            <div
                                key={exp.id}
                                className="bg-stone-900/60 backdrop-blur-md rounded-2xl p-6 border border-stone-800/60 shadow-lg hover:border-stone-700 transition"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-white">{exp.title || 'Untitled'}</h3>
                                        <p className="text-orange-400 font-medium">{exp.company}</p>
                                        <p className="text-stone-400 text-sm">{exp.duration}</p>
                                        <p className="text-stone-300 mt-2">{exp.description}</p>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <button
                                            onClick={() => navigate(`/admin/experiences/${exp.id}/edit`)}
                                            className="p-2 hover:bg-orange-600/20 rounded-xl text-orange-400 hover:text-orange-300 transition"
                                        >
                                            <FiEdit2 size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(exp.id)}
                                            className="p-2 hover:bg-red-600/20 rounded-xl text-red-400 hover:text-red-300 transition"
                                        >
                                            <FiTrash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
