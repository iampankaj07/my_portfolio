import React, { useEffect, useState } from 'react';
import { FaFacebook, FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import useBackToTop from '../hooks/useBackToTop';
import { getFooterContactInfo } from '../services/contactServices';
import { analyticsService } from '../services/analyticsService';

interface FooterContactInfo {
    email?: string;
    phone?: string;
    location?: string;
    address?: string;
    name?: string;
}

const Footer: React.FC = () => {
    const { progress, handleClick } = useBackToTop();
    const [contactInfo, setContactInfo] = useState<FooterContactInfo>({});

    useEffect(() => {
        const loadContactInfo = async () => {
            try {
                const info = await getFooterContactInfo();
                if (info) {
                    setContactInfo(info as FooterContactInfo);
                }
            } catch (error) {
                console.error('Failed to load footer contact info:', error);
            }
        };

        loadContactInfo();
    }, []);

    return (
        <footer className="relative bg-slate-950 text-slate-400 border-t border-slate-900/60 pt-16 pb-12 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h4 className="text-xl font-bold text-white tracking-tight">
                            {contactInfo.name || 'Pankaj Dulal'}
                        </h4>
                        <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
                            Building high-performance web systems with modern stacks, premium micro-animations, and clean interface designs. Let's create something exceptional together.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a 
                                href="https://github.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                onClick={() => analyticsService.trackEvent('github_click')}
                                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-md" 
                                aria-label="GitHub"
                            >
                                <FaGithub size={16} />
                            </a>
                            <a 
                                href="https://linkedin.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                onClick={() => analyticsService.trackEvent('linkedin_click')}
                                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-md" 
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin size={16} />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-md" aria-label="Facebook">
                                <FaFacebook size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Explore
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                            <a href="/#home" className="hover:text-cyan-400 transition-colors">Home</a>
                            <a href="/#about" className="hover:text-cyan-400 transition-colors">About</a>
                            <a href="/#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
                            <a href="/#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
                            <Link to="/blog" className="hover:text-cyan-400 transition-colors">Blog</Link>
                            <a href="/#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
                        </div>
                    </div>

                    {/* Contact Info Details */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Get In Touch
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-cyan-400 shrink-0" />
                                {contactInfo.email ? (
                                    <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                                        {contactInfo.email}
                                    </a>
                                ) : (
                                    <span>contact@yourdomain.com</span>
                                )}
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhone className="text-cyan-400 shrink-0" />
                                {contactInfo.phone ? (
                                    <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors">
                                        {contactInfo.phone}
                                    </a>
                                ) : (
                                    <span>+1 (234) 567-8900</span>
                                )}
                            </li>
                            <li className="flex items-center gap-3">
                                <FaMapMarkerAlt className="text-cyan-400 shrink-0" />
                                <span>{contactInfo.location || contactInfo.address || 'San Francisco, CA'}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <p className="text-xs text-slate-600">
                        © {new Date().getFullYear()} {contactInfo.name || 'Pankaj Dulal'}. All rights reserved.
                    </p>

                    <button 
                        aria-label="Back to top" 
                        onClick={handleClick} 
                        className="group relative w-11 h-11 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer shadow-lg hover:shadow-cyan-500/5"
                    >
                        <svg viewBox="0 0 36 36" className="w-8 h-8">
                            <path className="circle-bg" d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831A15.9155 15.9155 0 1 0 18 2.0845" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeOpacity="0.06" />
                            <path className="circle-progress" d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831A15.9155 15.9155 0 1 0 18 2.0845" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="100" strokeDashoffset={`${100 - Math.round(progress)}`} strokeLinecap="round" />
                        </svg>
                        <span className="absolute text-slate-400 group-hover:text-cyan-400 group-hover:-translate-y-0.5 transition-all text-sm font-bold">↑</span>
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
