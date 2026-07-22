import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contactAdminService } from '../../services/adminDataService';
import { FiTrash2, FiArrowLeft } from 'react-icons/fi';

interface Message {
    id: string;
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    createdAt?: any;
}

export default function AdminMessages() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadMessages();
    }, []);

    const loadMessages = async () => {
        try {
            setLoading(true);
            const data = await contactAdminService.getMessages();
            setMessages(data as Message[]);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await contactAdminService.deleteMessage(id);
                setMessages(messages.filter((m) => m.id !== id));
            } catch (err: any) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-stone-950 p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/admin/dashboard')}
                        className="p-2 hover:bg-stone-800 rounded-xl text-stone-300 hover:text-white transition"
                    >
                        <FiArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-white">Messages</h1>
                </div>

                {error && (
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-xl">
                        <p className="text-red-400">{error}</p>
                    </div>
                )}

                {loading ? (
                    <div className="text-center text-stone-400">Loading messages...</div>
                ) : messages.length === 0 ? (
                    <div className="text-center text-stone-400">No messages yet</div>
                ) : (
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className="bg-stone-900/60 backdrop-blur-md rounded-2xl p-6 border border-stone-800/60 shadow-lg hover:border-stone-700 transition"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold text-white">{msg.subject || 'No Subject'}</h3>
                                        <p className="text-stone-400 text-sm">
                                            From: {msg.name || 'Unknown'} ({msg.email || 'No email'})
                                        </p>
                                        {msg.createdAt && (
                                            <p className="text-slate-500 text-xs mt-1">
                                                {new Date(msg.createdAt.toDate?.() || msg.createdAt).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleDelete(msg.id)}
                                        className="p-2 hover:bg-red-600/20 rounded-xl text-red-400 hover:text-red-300 transition"
                                    >
                                        <FiTrash2 size={20} />
                                    </button>
                                </div>
                                <p className="text-stone-300">{msg.message}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
