import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactInfoAdminService, aboutAdminService } from '../../services/adminDataService';
import { FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiUser, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

interface ContactInfo {
    id: string;
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    address?: string;
}

interface AboutBioInfo {
    id: string;
    name?: string;
    role?: string;
    description?: string;
    herodesc?: string;
    github?: string;
    linkedin?: string;
    email?: string;
    profileImage?: string;
}

export default function AdminContacts() {
    const [contact, setContact] = useState<ContactInfo | null>(null);
    const [aboutBio, setAboutBio] = useState<AboutBioInfo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const contactData = await contactInfoAdminService.getLatestContact();
            setContact(contactData as ContactInfo | null);
            
            const aboutData = await aboutAdminService.getLatestAbout();
            setAboutBio(aboutData as AboutBioInfo | null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteContact = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this contact info?')) {
            try {
                await contactInfoAdminService.deleteContact(id);
                setContact(null);
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    const handleDeleteAbout = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this about bio document?')) {
            try {
                await aboutAdminService.deleteAbout(id);
                setAboutBio(null);
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-stone-950 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">About & Contact Info Management</h1>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-stone-400 py-12">Loading data from Firebase...</div>
                ) : (
                    <div className="space-y-12">
                        
                        {/* Section 1: Main About Bio Details */}
                        <div className="bg-stone-900 rounded-3xl border border-stone-800 p-8 shadow-xl">
                            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-stone-800">
                                <div>
                                    <p className="text-cyan-400 uppercase tracking-widest text-xs font-semibold mb-2">Homepage & Hero Section</p>
                                    <h2 className="text-2xl font-bold text-white">About Bio Details</h2>
                                    <p className="mt-1 text-sm text-stone-400">Controls your name, job role headline, descriptions, and profiles in the hero section.</p>
                                </div>
                                <div className="flex gap-3">
                                    {aboutBio ? (
                                        <>
                                            <button
                                                onClick={() => navigate(`/admin/about-bio/${aboutBio.id}/edit`)}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-stone-800 hover:bg-slate-600 text-white rounded-xl text-sm font-semibold transition"
                                            >
                                                <FiEdit2 size={16} /> Edit Bio
                                            </button>
                                            <button
                                                onClick={() => handleDeleteAbout(aboutBio.id)}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold transition"
                                            >
                                                <FiTrash2 size={16} /> Delete
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => navigate('/admin/about-bio/new')}
                                            className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-semibold transition"
                                        >
                                            <FiPlus size={16} /> Create About Bio
                                        </button>
                                    )}
                                </div>
                            </div>

                            {aboutBio ? (
                                <div className="space-y-6">
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        {aboutBio.profileImage && (
                                            <img 
                                                src={aboutBio.profileImage} 
                                                alt={aboutBio.name} 
                                                className="w-24 h-24 rounded-full object-cover border-2 border-cyan-500/30"
                                            />
                                        )}
                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                                <FiUser className="text-cyan-400" /> {aboutBio.name}
                                            </h3>
                                            <p className="text-cyan-400 font-medium text-sm">{aboutBio.role || 'No role headline set'}</p>
                                            {aboutBio.herodesc && <p className="text-stone-300 text-sm italic max-w-2xl">"{aboutBio.herodesc}"</p>}
                                        </div>
                                    </div>

                                    <div className="bg-stone-950/50 rounded-2xl p-6 border border-stone-800/50">
                                        <h4 className="text-xs uppercase tracking-wider text-slate-500 mb-2 font-bold">Biography Text</h4>
                                        <p className="text-sm text-stone-300 leading-relaxed whitespace-pre-wrap">{aboutBio.description || 'No detailed biography entered.'}</p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="bg-stone-950/40 border border-slate-800 rounded-xl p-4">
                                            <span className="text-xs text-slate-500 block mb-1">GitHub</span>
                                            <span className="text-sm font-medium text-stone-300 truncate block">{aboutBio.github || 'Not linked'}</span>
                                        </div>
                                        <div className="bg-stone-950/40 border border-slate-800 rounded-xl p-4">
                                            <span className="text-xs text-slate-500 block mb-1">LinkedIn</span>
                                            <span className="text-sm font-medium text-stone-300 truncate block">{aboutBio.linkedin || 'Not linked'}</span>
                                        </div>
                                        <div className="bg-stone-950/40 border border-slate-800 rounded-xl p-4">
                                            <span className="text-xs text-slate-500 block mb-1">Bio Email</span>
                                            <span className="text-sm font-medium text-stone-300 truncate block">{aboutBio.email || 'Not set'}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-slate-500 py-8">No homepage bio document found. Create one to display hero data on the site.</div>
                            )}
                        </div>

                        {/* Section 2: Footer Contact Info */}
                        <div className="bg-stone-900 rounded-3xl border border-stone-800 p-8 shadow-xl">
                            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-stone-800">
                                <div>
                                    <p className="text-cyan-400 uppercase tracking-widest text-xs font-semibold mb-2">Footer Info Details</p>
                                    <h2 className="text-2xl font-bold text-white">Footer Contact Details</h2>
                                    <p className="mt-1 text-sm text-stone-400">Controls email, phone number, and locations displayed at the bottom footer of all pages.</p>
                                </div>
                                <div className="flex gap-3">
                                    {contact ? (
                                        <>
                                            <button
                                                onClick={() => navigate(`/admin/about/${contact.id}/edit`)}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-stone-800 hover:bg-slate-600 text-white rounded-xl text-sm font-semibold transition"
                                            >
                                                <FiEdit2 size={16} /> Edit Contact
                                            </button>
                                            <button
                                                onClick={() => handleDeleteContact(contact.id)}
                                                className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold transition"
                                            >
                                                <FiTrash2 size={16} /> Delete
                                            </button>
                                        </>
                                    ) : (
                                        <button
                                            onClick={() => navigate('/admin/about/new')}
                                            className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-sm font-semibold transition"
                                        >
                                            <FiPlus size={16} /> Create Contact Info
                                        </button>
                                    )}
                                </div>
                            </div>

                            {contact ? (
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    <div className="rounded-2xl bg-stone-950/40 p-5 border border-stone-800/50 flex items-start gap-4">
                                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400"><FiMail size={20} /></div>
                                        <div>
                                            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Email</span>
                                            <span className="text-base font-semibold text-white break-all">{contact.email || 'Not set'}</span>
                                        </div>
                                    </div>
                                    <div className="rounded-2xl bg-stone-950/40 p-5 border border-stone-800/50 flex items-start gap-4">
                                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400"><FiPhone size={20} /></div>
                                        <div>
                                            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Phone</span>
                                            <span className="text-base font-semibold text-white">{contact.phone || 'Not set'}</span>
                                        </div>
                                    </div>
                                    <div className="rounded-2xl bg-stone-950/40 p-5 border border-stone-800/50 flex items-start gap-4">
                                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400"><FiMapPin size={20} /></div>
                                        <div>
                                            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Location</span>
                                            <span className="text-base font-semibold text-white">{contact.location || 'Not set'}</span>
                                        </div>
                                    </div>
                                    {contact.address && (
                                        <div className="col-span-1 sm:col-span-3 rounded-2xl bg-stone-950/40 p-5 border border-stone-800/50">
                                            <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">Full Address</span>
                                            <span className="text-sm text-slate-200">{contact.address}</span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center text-slate-500 py-8">No contact details found. Add footer contact details to display them correctly.</div>
                            )}
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}
