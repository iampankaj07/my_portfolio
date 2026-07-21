import React, { useEffect, useState } from 'react';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';
import useBackToTop from '../hooks/useBackToTop';
import { getFooterContactInfo } from '../services/contactServices';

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
        <footer className="py-12 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent text-slate-200 relative glass-nav">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="text-lg font-semibold">{contactInfo.name || 'Pankaj Dulal'}</div>
                    <div className="text-sm opacity-70">© {new Date().getFullYear()}</div>
                </div>

                <div className="flex flex-col items-center md:items-start gap-1 text-sm text-slate-300">
                    {contactInfo.email ? (
                        <a href={`mailto:${contactInfo.email}`} className="hover:text-white">
                            {contactInfo.email}
                        </a>
                    ) : (
                        <span>contact@yourdomain.com</span>
                    )}

                    {contactInfo.phone ? (
                        <a href={`tel:${contactInfo.phone}`} className="hover:text-white">
                            {contactInfo.phone}
                        </a>
                    ) : (
                        <span>+1 (234) 567-8900</span>
                    )}

                    {contactInfo.location ? (
                        <span>{contactInfo.location}</span>
                    ) : contactInfo.address ? (
                        <span>{contactInfo.address}</span>
                    ) : (
                        <span>San Francisco, CA</span>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <a href="https://github.com" className="social-icon" aria-label="GitHub"><FaGithub /></a>
                    <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href="https://twitter.com" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
                </div>

                <button aria-label="Back to top" onClick={handleClick} className="relative w-12 h-12 rounded-full bg-cyan-600/10 border border-cyan-500/30 flex items-center justify-center">
                    <svg viewBox="0 0 36 36" className="w-8 h-8">
                        <path className="circle-bg" d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831A15.9155 15.9155 0 1 0 18 2.0845" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeOpacity="0.12" />
                        <path className="circle-progress" d="M18 2.0845a15.9155 15.9155 0 1 0 0 31.831A15.9155 15.9155 0 1 0 18 2.0845" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeDasharray="100" strokeDashoffset={`${100 - Math.round(progress)}`} strokeLinecap="round" />
                    </svg>
                </button>
            </div>
        </footer>
    );
};

export default Footer;
