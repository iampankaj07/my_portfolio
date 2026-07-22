import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await authService.loginAdmin(email, password);
            navigate('/admin/dashboard');
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-stone-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background design accents */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md relative z-10">
                <div className="bg-stone-900 rounded-2xl shadow-xl p-8 border border-stone-850">
                    <div className="mb-8 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500 font-extrabold text-lg mx-auto mb-4">
                            PD
                        </div>
                        <h1 className="text-2xl font-extrabold text-stone-50 tracking-tight">Admin System</h1>
                        <p className="text-stone-400 text-xs mt-1">Authenticate to manage portfolio assets</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-center">
                            <p className="text-red-400 text-xs font-semibold">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@domain.com"
                                className="w-full px-4 py-3 bg-stone-950 border border-stone-850 rounded-xl text-stone-100 placeholder-stone-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition text-sm"
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-wider">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-3 bg-stone-950 border border-stone-850 rounded-xl text-stone-100 placeholder-stone-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition text-sm"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-stone-800 text-white font-bold rounded-xl transition duration-200 shadow-lg shadow-orange-600/15 text-sm"
                        >
                            {loading ? (
                                <div className="flex items-center justify-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    <span>Verifying...</span>
                                </div>
                            ) : 'Access Dashboard'}
                        </button>
                    </form>

                    <div className="mt-8 p-4 bg-stone-950/60 rounded-xl border border-stone-850">
                        <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                            Access Info
                        </p>
                        <p className="text-xs text-stone-500 leading-relaxed">
                            Use register credentials to edit projects, modify personal info bio text, or update messages inbox.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
