import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService, AuthUser } from '../services/authService';
import {
    contactAdminService,
    blogAdminService,
    projectAdminService,
    skillsAdminService,
    experienceAdminService,
} from '../services/adminDataService';
import { 
    FiLogOut, 
    FiMenu, 
    FiX, 
    FiGrid, 
    FiMessageSquare, 
    FiBookOpen, 
    FiFolder, 
    FiCpu, 
    FiInfo, 
    FiBriefcase, 
    FiPlus, 
    FiArrowRight, 
    FiExternalLink 
} from 'react-icons/fi';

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
            const [messages, blogs, projects, skills, experiences] = await Promise.all([
                contactAdminService.getMessages(),
                blogAdminService.getBlogs(),
                projectAdminService.getProjects(),
                skillsAdminService.getSkills(),
                experienceAdminService.getExperiences(),
            ]);

            setStats({
                messages: messages.length,
                blogs: blogs.length,
                projects: projects.length,
                skills: skills.length,
                experiences: experiences.length,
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
            <div className="min-h-screen bg-stone-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-stone-400 text-sm font-medium">Entering dashboard...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col md:flex-row font-sans">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-stone-900 border-r border-stone-800/80 transition-transform duration-300 md:translate-x-0 md:static ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-0'
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Sidebar Header */}
                    <div className="px-6 py-5 border-b border-stone-850 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-orange-600/10 border border-orange-500/30 flex items-center justify-center text-orange-500 font-bold text-sm">
                                PD
                            </div>
                            <span className="font-bold text-stone-100 tracking-tight">Admin System</span>
                        </div>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="text-stone-400 hover:text-white md:hidden"
                        >
                            <FiX size={20} />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-1.5">
                        <Link
                            to="/admin/dashboard"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-orange-500 text-white font-medium shadow-md shadow-orange-500/10 transition"
                        >
                            <FiGrid size={18} />
                            Dashboard
                        </Link>
                        <Link
                            to="/admin/messages"
                            className="flex items-center justify-between px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <div className="flex items-center gap-3">
                                <FiMessageSquare size={18} />
                                <span>Messages</span>
                            </div>
                            {stats.messages > 0 && (
                                <span className="text-xs bg-orange-500/20 text-orange-400 font-semibold px-2 py-0.5 rounded-full border border-orange-500/10">
                                    {stats.messages}
                                </span>
                            )}
                        </Link>
                        <Link
                            to="/admin/blogs"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <FiBookOpen size={18} />
                            Blogs
                        </Link>
                        <Link
                            to="/admin/projects"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <FiFolder size={18} />
                            Projects
                        </Link>
                        <Link
                            to="/admin/skills"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <FiCpu size={18} />
                            Skills
                        </Link>
                        <Link
                            to="/admin/about"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <FiInfo size={18} />
                            About Info
                        </Link>
                        <Link
                            to="/admin/experiences"
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-400 hover:bg-stone-850 hover:text-stone-200 transition"
                        >
                            <FiBriefcase size={18} />
                            Experiences
                        </Link>
                        
                        <div className="pt-6 border-t border-stone-850 mt-6">
                            <a
                                href="/"
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-stone-500 hover:text-stone-300 transition text-sm font-medium"
                            >
                                <span>Portfolio Site</span>
                                <FiExternalLink size={14} />
                            </a>
                        </div>
                    </nav>

                    {/* User Info & Logout */}
                    <div className="p-4 border-t border-stone-850 bg-stone-900/50">
                        <div className="flex items-center justify-between">
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-stone-200 truncate">{user?.displayName || 'Admin'}</p>
                                <p className="text-xs text-stone-500 truncate">{user?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 hover:bg-stone-800 rounded-lg text-stone-400 hover:text-orange-400 transition"
                                title="Logout"
                            >
                                <FiLogOut size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header Trigger */}
            <header className="md:hidden bg-stone-900 border-b border-stone-800/80 px-6 py-4 flex items-center justify-between">
                <span className="font-bold text-stone-100">Admin Control</span>
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="text-stone-400 hover:text-white"
                >
                    <FiMenu size={22} />
                </button>
            </header>

            {/* Main Area */}
            <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-6xl mx-auto w-full">
                <div className="mb-10">
                    <h2 className="text-3xl font-extrabold text-stone-50 tracking-tight">Overview</h2>
                    <p className="text-stone-400 text-sm mt-1">Manage content, view inbox data, and update timeline events.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
                    <StatCard title="Inbox" value={stats.messages} icon={<FiMessageSquare />} link="/admin/messages" />
                    <StatCard title="Blogs" value={stats.blogs} icon={<FiBookOpen />} link="/admin/blogs" />
                    <StatCard title="Projects" value={stats.projects} icon={<FiFolder />} link="/admin/projects" />
                    <StatCard title="Skills" value={stats.skills} icon={<FiCpu />} link="/admin/skills" />
                    <StatCard title="Timeline" value={stats.experiences} icon={<FiBriefcase />} link="/admin/experiences" />
                </div>

                {/* Action hub */}
                <div className="bg-stone-900 rounded-2xl p-6 border border-stone-850 shadow-xl">
                    <h3 className="text-lg font-bold text-stone-100 mb-6 tracking-tight">Content Additions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <ActionCard
                            title="Publish Blog Post"
                            desc="Write a new article, support markdown content, and attach details."
                            link="/admin/blogs/new"
                            color="orange"
                        />
                        <ActionCard
                            title="Add Portfolio Project"
                            desc="Display new creations, technology stacks, and live links."
                            link="/admin/projects/new"
                            color="orange"
                        />
                        <ActionCard
                            title="Register Technical Skill"
                            desc="List custom frameworks, language details, and tool badges."
                            link="/admin/skills/new"
                            color="orange"
                        />
                        <ActionCard
                            title="Register Job Experience"
                            desc="Document professional timelines, positions, and company roles."
                            link="/admin/experiences/new"
                            color="orange"
                        />
                    </div>
                </div>
            </main>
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
    icon: React.ReactNode;
    link: string;
}) {
    return (
        <Link
            to={link}
            className="bg-stone-900 hover:bg-stone-850/80 border border-stone-850 hover:border-orange-500/40 p-5 rounded-2xl transition-all duration-300 group shadow-md"
        >
            <div className="text-xl text-stone-400 group-hover:text-orange-400 transition-colors mb-3">
                {icon}
            </div>
            <p className="text-stone-400 text-xs font-medium uppercase tracking-wider">{title}</p>
            <p className="text-3xl font-extrabold text-stone-100 mt-1">{value}</p>
        </Link>
    );
}

function ActionCard({
    title,
    desc,
    link,
    color,
}: {
    title: string;
    desc: string;
    link: string;
    color: string;
}) {
    return (
        <Link
            to={link}
            className="p-5 rounded-xl bg-stone-950 hover:bg-stone-900 border border-stone-850 hover:border-orange-500/40 transition-all duration-300 group flex items-start justify-between gap-4"
        >
            <div className="space-y-1">
                <h4 className="font-bold text-stone-100 group-hover:text-orange-400 transition-colors">{title}</h4>
                <p className="text-xs text-stone-400 leading-relaxed">{desc}</p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-stone-900 group-hover:bg-orange-500/10 flex items-center justify-center text-stone-400 group-hover:text-orange-400 transition-all shrink-0">
                <FiPlus size={16} />
            </div>
        </Link>
    );
}

