import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactInfoAdminService } from '../../services/adminDataService';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';

interface ContactInfo {
    id: string;
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    address?: string;
}

export default function AdminContacts() {
    const [contacts, setContacts] = useState<ContactInfo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        try {
            setLoading(true);
            const data = await contactInfoAdminService.getContacts();
            setContacts(data as ContactInfo[]);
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
                setContacts(contacts.filter((c) => c.id !== id));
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
                        <h1 className="text-3xl font-bold text-white">Contact Info</h1>
                    </div>
                    <button
                        onClick={() => navigate('/admin/contacts/new')}
                        className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition"
                    >
                        <FiPlus size={20} /> Add Contact Info
                    </button>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-lg">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-slate-400">Loading contact info...</div>
                ) : contacts.length === 0 ? (
                    <div className="text-center text-slate-400">No contact info available. Add one.</div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-white">{contact.name || 'Contact Info'}</h3>
                                        <p className="text-slate-400 text-sm">{contact.email || 'No email provided'}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => navigate(`/admin/contacts/${contact.id}/edit`)}
                                            className="p-2 hover:bg-blue-600/20 rounded text-blue-400 hover:text-blue-300 transition"
                                        >
                                            <FiEdit2 size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(contact.id)}
                                            className="p-2 hover:bg-red-600/20 rounded text-red-400 hover:text-red-300 transition"
                                        >
                                            <FiTrash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-2 text-slate-300">
                                    {contact.phone && <p>Phone: {contact.phone}</p>}
                                    {contact.location && <p>Location: {contact.location}</p>}
                                    {contact.address && <p>Address: {contact.address}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
