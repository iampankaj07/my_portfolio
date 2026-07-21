import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactInfoAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

interface ContactInfo {
    id: string;
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    address?: string;
}

export default function AdminContacts() {
    const [contact, setContact] = useState<ContactInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadContact();
    }, []);

    const loadContact = async () => {
        try {
            setLoading(true);
            const data = await contactInfoAdminService.getLatestContact();
            setContact(data as ContactInfo | null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this contact info?')) {
            try {
                await contactInfoAdminService.deleteContact(id);
                setContact(null);
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/admin/dashboard')}
                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition"
                        >
                            <FiArrowLeft size={24} />
                        </button>
                        <h1 className="text-3xl font-bold text-white">About / Contact Info</h1>
                    </div>
                    {!contact && (
                        <button
                            onClick={() => navigate('/admin/about/new')}
                            className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition"
                        >
                            <FiPlus size={20} /> Add Contact Info
                        </button>
                    )}
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-lg">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-slate-400">Loading contact info...</div>
                ) : !contact ? (
                    <div className="text-center text-slate-400">No contact info available. Add one.</div>
                ) : (
                    <div className="bg-slate-800 rounded-[2rem] border border-slate-700 p-10 shadow-[0_20px_60px_rgba(15,23,42,0.6)]">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-8">
                            <div>
                                <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm font-semibold mb-2">About / Contact Info</p>
                                <h2 className="text-4xl font-bold text-white">{contact.name || 'Contact Details'}</h2>
                                <p className="mt-3 text-slate-400 max-w-2xl">This is the single contact entry used for your portfolio contact section.</p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => navigate(`/admin/about/${contact.id}/edit`)}
                                    className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full transition"
                                >
                                    <FiEdit2 size={18} /> Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(contact.id)}
                                    className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition"
                                >
                                    <FiTrash2 size={18} /> Delete
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="rounded-3xl bg-slate-900/80 p-6 border border-slate-700">
                                <p className="text-slate-400 uppercase tracking-[0.2em] text-xs mb-2">Email</p>
                                <p className="text-xl font-semibold text-white">{contact.email || 'Not set'}</p>
                            </div>
                            <div className="rounded-3xl bg-slate-900/80 p-6 border border-slate-700">
                                <p className="text-slate-400 uppercase tracking-[0.2em] text-xs mb-2">Phone</p>
                                <p className="text-xl font-semibold text-white">{contact.phone || 'Not set'}</p>
                            </div>
                            <div className="rounded-3xl bg-slate-900/80 p-6 border border-slate-700">
                                <p className="text-slate-400 uppercase tracking-[0.2em] text-xs mb-2">Location</p>
                                <p className="text-xl font-semibold text-white">{contact.location || 'Not set'}</p>
                            </div>
                        </div>
                        {contact.address && (
                            <div className="mt-8 rounded-3xl bg-slate-900/80 p-6 border border-slate-700">
                                <p className="text-slate-400 uppercase tracking-[0.2em] text-xs mb-2">Address</p>
                                <p className="text-white">{contact.address}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
