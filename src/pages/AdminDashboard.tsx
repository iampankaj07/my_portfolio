import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { AuthUser } from '../services/authService';
import {
    contactAdminService,
    blogAdminService,
    projectAdminService,
    skillsAdminService,
    experienceAdminService,
    contactInfoAdminService,
} from '../services/adminDataService';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';

import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export default function AdminDashboard() {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [stats, setStats] = useState({
        messages: 0,
        blogs: 0,
        projects: 0,
        skills: 0,
        experiences: 0,
        contacts: 0,
        visitors: 0,
    });
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = authService.onAuthStateChanged((authUser) => {
            if (authUser) {
                setUser(authUser);
                loadStats();
            } else {
                navigate('/admin');
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [navigate]);

    const loadStats = async () => {
        try {
            const [messages, blogs, projects, skills, experiences, latestContact, analyticsSnap] = await Promise.all([
                contactAdminService.getMessages(),
                blogAdminService.getBlogs(),
                projectAdminService.getProjects(),
                skillsAdminService.getSkills(),
                experienceAdminService.getExperiences(),
                contactInfoAdminService.getLatestContact(),
                getDocs(collection(db, 'analytics_events')),
            ]);

            setStats({
                messages: messages.length,
                blogs: blogs.length,
                projects: projects.length,
                skills: skills.length,
                experiences: experiences.length,
                contacts: latestContact ? 1 : 0,
                visitors: analyticsSnap.size,
            });
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    };

    const handleLogout = async () => {
        try {
            await authService.logout();
            navigate('/admin');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-white">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
                <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="text-slate-300 hover:text-white md:hidden"
                        >
                            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-white font-semibold">{user?.displayName || 'Admin'}</p>
                            <p className="text-slate-400 text-sm">{user?.email}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition"
                            title="Logout"
                        >
                            <FiLogOut size={20} />
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* Sidebar */}
                <aside
                    className={`${sidebarOpen ? 'w-64' : 'w-0'
                        } bg-slate-800 border-r border-slate-700 transition-all duration-300 overflow-hidden md:w-64`}
                >
                    <nav className="p-6 space-y-4">
                        <a
                            href="/admin/dashboard"
                            className="block px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                        >
                            📊 Dashboard
                        </a>
                        <a
                            href="/admin/messages"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            💬 Messages ({stats.messages})
                        </a>
                        <a
                            href="/admin/blogs"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            📝 Blogs ({stats.blogs})
                        </a>
                        <a
                            href="/admin/projects"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            🚀 Projects ({stats.projects})
                        </a>
                        <a
                            href="/admin/skills"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            💻 Skills ({stats.skills})
                        </a>
                        <a
                            href="/admin/about"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            ℹ️ About
                        </a>
                        <a
                            href="/admin/experiences"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            👔 Experiences ({stats.experiences})
                        </a>
                        <a
                            href="/admin/analytics"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            📈 Visitor Analytics ({stats.visitors})
                        </a>
                        <hr className="border-slate-700" />
                        <a
                            href="/"
                            className="block px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-700 transition"
                        >
                            ← Back to Portfolio
                        </a>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6">
                    <div className="max-w-6xl">
                        <h2 className="text-3xl font-bold text-white mb-8">Welcome to Admin Panel</h2>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
                            <StatCard
                                title="Messages"
                                value={stats.messages}
                                icon="💬"
                                link="/admin/messages"
                            />
                            <StatCard
                                title="Blogs"
                                value={stats.blogs}
                                icon="📝"
                                link="/admin/blogs"
                            />
                            <StatCard
                                title="Projects"
                                value={stats.projects}
                                icon="🚀"
                                link="/admin/projects"
                            />
                            <StatCard
                                title="Skills"
                                value={stats.skills}
                                icon="💻"
                                link="/admin/skills"
                            />
                            <StatCard
                                title="Experiences"
                                value={stats.experiences}
                                icon="👔"
                                link="/admin/experiences"
                            />
                            <StatCard
                                title="Visitor Hits"
                                value={stats.visitors}
                                icon="📈"
                                link="/admin/analytics"
                            />
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                            <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <a
                                    href="/admin/blogs/new"
                                    className="p-4 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-600 rounded-lg text-blue-400 font-semibold transition"
                                >
                                    ➕ Add New Blog
                                </a>
                                <a
                                    href="/admin/projects/new"
                                    className="p-4 bg-green-600/10 hover:bg-green-600/20 border border-green-600 rounded-lg text-green-400 font-semibold transition"
                                >
                                    ➕ Add New Project
                                </a>
                                <a
                                    href="/admin/skills/new"
                                    className="p-4 bg-purple-600/10 hover:bg-purple-600/20 border border-purple-600 rounded-lg text-purple-400 font-semibold transition"
                                >
                                    ➕ Add New Skill
                                </a>
                                <a
                                    href="/admin/experiences/new"
                                    className="p-4 bg-orange-600/10 hover:bg-orange-600/20 border border-orange-600 rounded-lg text-orange-400 font-semibold transition"
                                >
                                    ➕ Add New Experience
                                </a>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    icon,
    link,
}: {
    title: string;
    value: number;
    icon: string;
    link: string;
}) {
    return (
        <a
            href={link}
            className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition cursor-pointer"
        >
            <div className="text-3xl mb-2">{icon}</div>
            <p className="text-slate-400 text-sm">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
        </a>
    );
}
