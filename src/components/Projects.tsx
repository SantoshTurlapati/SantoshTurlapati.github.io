import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { projects } from '../data/projects';
import { ArrowUpRight, CodeXml } from 'lucide-react';

export default function Projects() {
    return (
        <section id="projects" className="py-28 relative">
            <div className="section-container">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="section-label"
                >
                    FEATURED_WORK
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.1 }}
                    className="section-heading max-w-3xl mb-6"
                >
                    Projects that solve{' '}
                    <span className="text-[var(--color-accent)]">real problems</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.15 }}
                    className="text-[var(--color-text-secondary)] max-w-xl mb-20"
                >
                    Each project represents a genuine attempt to build useful, practical software.
                </motion.p>

                {/* Case Studies */}
                <div className="space-y-32">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({
    project,
    index,
}: {
    project: (typeof projects)[0];
    index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className={`grid lg:grid-cols-2 gap-10 xl:gap-14 items-center ${!isEven ? 'lg:direction-rtl' : ''
                }`}
            style={{ direction: 'ltr' }}
        >
            {/* Screenshot */}
            <motion.div
                style={{ y, direction: 'ltr' }}
                className={`relative group min-w-0 ${!isEven ? 'lg:order-2' : ''}`}
            >
                <div
                    className="relative rounded-2xl overflow-hidden aspect-[16/10]"
                    style={{
                        background: `linear-gradient(135deg, ${project.color}08, ${project.color}03)`,
                        border: `1px solid ${project.color}20`,
                    }}
                >
                    {project.image ? (
                        <>
                            <img
                                src={project.image}
                                alt={`${project.title} preview`}
                                loading="lazy"
                                className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.035] ${
                                    project.imageFit === 'contain' ? 'object-contain p-8 bg-white' : 'object-cover'
                                }`}
                            />
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: project.imageFit === 'contain'
                                        ? 'transparent'
                                        : 'linear-gradient(180deg, rgba(9,9,11,0.05), rgba(9,9,11,0.58))',
                                }}
                            />
                            <div className={`absolute left-5 bottom-5 z-10 ${project.imageFit === 'contain' ? 'rounded-lg bg-white/90 px-3 py-2' : ''}`}>
                                <p className={`text-sm font-semibold ${project.imageFit === 'contain' ? 'text-slate-950' : 'text-white'}`}>{project.title}</p>
                                <p className={`text-[10px] tracking-widest uppercase ${project.imageFit === 'contain' ? 'text-slate-600' : 'text-white/70'}`}>{project.ownership} project</p>
                            </div>
                        </>
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                        <div className="text-center max-w-xs">
                            <div className="w-20 h-20 rounded-3xl mx-auto mb-5 flex items-center justify-center"
                                style={{ background: `${project.color}18`, border: `1px solid ${project.color}35`, boxShadow: `0 20px 60px ${project.color}18` }}>
                                <span className="font-mono text-3xl font-bold" style={{ color: project.color }}>{project.number}</span>
                            </div>
                            <p className="text-xl font-semibold mb-2">{project.title}</p>
                            <p className="text-xs text-[var(--color-text-muted)] tracking-widest uppercase">{project.ownership} project</p>
                        </div>
                        </div>
                    )}

                    {/* Hover overlay */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                            background: `radial-gradient(circle at 50% 50%, ${project.color}08, transparent 70%)`,
                        }}
                    />
                </div>
            </motion.div>

            {/* Info */}
            <div className={`min-w-0 ${!isEven ? 'lg:order-1' : ''}`} style={{ direction: 'ltr' }}>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: `${project.color}18`, color: project.color, border: `1px solid ${project.color}35` }}>{project.status}</span>
                    <span className="text-xs text-[var(--color-text-muted)] px-3 py-1 rounded-full border border-[var(--color-border)]">{project.ownership}</span>
                </div>
                <span
                    className="font-mono text-6xl font-bold block mb-4 transition-colors"
                    style={{ color: `${project.color}25` }}
                >
                    {project.number}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">{project.title}</h3>
                <p className="text-[var(--color-accent)] font-medium text-sm mb-4">
                    {project.subtitle}
                </p>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                    {project.description}
                </p>

                {/* Problem / Solution */}
                <div className="grid sm:grid-cols-2 gap-3 mb-6 items-stretch">
                    <div className="glass-card min-w-0 h-full p-5">
                        <span className="text-xs font-mono text-[var(--color-text-muted)] tracking-wider block mb-1">
                            PROBLEM
                        </span>
                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{project.problem}</p>
                    </div>
                    <div className="glass-card min-w-0 h-full p-5">
                        <span className="text-xs font-mono text-[var(--color-text-muted)] tracking-wider block mb-1">
                            SOLUTION
                        </span>
                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{project.solution}</p>
                    </div>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="mono-tag"
                            style={{ borderColor: `${project.color}30`, color: project.color }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm"><CodeXml size={16} /> GitHub <ArrowUpRight size={14} /></a>}
                    {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">Live Demo <ArrowUpRight size={16} /></a>}
                    {!project.github && !project.liveDemo && <span className="text-xs text-[var(--color-text-muted)]">Private / not published yet</span>}
                </div>
            </div>
        </motion.div>
    );
}
