import React, { useRef } from 'react';
import AnimatedCard from './AnimatedCard';
import { useProjectCard } from '../../hooks/useProjectCard';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { analyticsService } from '../../services/analyticsService';

export const ProjectCard: React.FC<{ project: any; index?: number }> = ({ project, index = 0 }) => {
    const ref = useRef<HTMLDivElement | null>(null);
    useProjectCard(ref);

    return (
        <AnimatedCard ref={ref as any} index={index} className="project-card">
            <div 
                className="group cursor-pointer"
                onClick={() => analyticsService.trackEvent('project_open', { projectId: project.id, projectName: project.title })}
            >
                <div className="relative h-48 overflow-hidden project-image-mask">
                    <div className="absolute inset-0 project-overlay z-10 pointer-events-none" aria-hidden></div>
                    <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="w-full h-full object-cover transform transition-transform duration-700" />
                </div>
                <div className="p-6 relative">
                    <h3 className="text-2xl font-bold mb-2 project-title">{project.title}</h3>
                    <p className="text-slate-400 mb-4 line-clamp-3">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech: string, i: number) => (
                            <span key={i} className="tech-chip px-3 py-1 bg-slate-900/60 border border-slate-700 text-cyan-400 rounded-full text-sm font-medium">
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="project-cta flex items-center gap-4 opacity-0 translate-y-2">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-2">
                                <FaGithub /> GitHub
                            </a>
                        )}
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noreferrer" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors flex items-center gap-2">
                                <FaExternalLinkAlt /> Demo
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </AnimatedCard>
    );
};

export default ProjectCard;
