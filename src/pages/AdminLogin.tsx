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
        <div className="min-h-screen bg-gradient-to-br from-stone-950 to-stone-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-stone-900 rounded-lg shadow-2xl p-8 border border-stone-800">
                    <h1 className="text-3xl font-bold text-white mb-2 text-center">Admin Panel</h1>
                    <p className="text-stone-400 text-center mb-8">Sign in to manage your portfolio</p>

                    {error && (
                        <div className="mb-4 p-4 bg-red-500/10 border border-red-500 rounded-lg">
                            <p className="text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@example.com"
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-stone-300 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-2 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-stone-700 text-white font-semibold rounded-lg transition duration-200"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 p-4 bg-stone-800/50 rounded-lg border border-stone-700">
                        <p className="text-xs text-stone-400 mb-2">
                            <strong>Demo Credentials (if setup):</strong>
                        </p>
                        <p className="text-xs text-stone-500">
                            Email: admin@example.com<br />
                            Password: admin123456
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
