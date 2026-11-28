import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { experiences } from '../data/experience';
import { Briefcase, BookOpen, GraduationCap } from 'lucide-react';

const typeIcons: Record<string, React.ElementType> = {
    internship: Briefcase,
    training: BookOpen,
    education: GraduationCap,
};

const typeColors: Record<string, string> = {
    internship: '#818cf8',
    training: '#34d399',
    education: '#f59e0b',
};

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });
    const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

    return (
        <section id="experience" className="py-28 relative">
            <div className="section-container">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="section-label"
                >
                    CAREER_PATH
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.1 }}
                    className="section-heading max-w-2xl mb-6"
                >
                    Experience &{' '}
                    <span className="text-[var(--color-accent)]">learning journey</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.15 }}
                    className="text-[var(--color-text-secondary)] max-w-xl mb-20"
                >
                    A timeline of internships, training, and professional growth milestones.
                </motion.p>

                {/* Timeline */}
                <div ref={containerRef} className="relative max-w-3xl mx-auto">
                    {/* Timeline track */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-border)]">
                        <motion.div
                            className="w-full rounded-full"
                            style={{
                                height: lineHeight,
                                background: 'linear-gradient(to bottom, var(--color-accent), var(--color-accent-secondary))',
                            }}
                        />
                    </div>

                    {/* Timeline items */}
                    <div className="space-y-16">
                        {experiences.map((exp, i) => {
                            const Icon = typeIcons[exp.type] || Briefcase;
                            const color = typeColors[exp.type] || '#818cf8';
                            const isLeft = i % 2 === 0;

                            return (
                                <motion.div
                                    key={exp.id}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className={`relative flex items-start gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center"
                                            style={{
                                                background: `${color}15`,
                                                border: `2px solid ${color}40`,
                                                boxShadow: `0 0 20px ${color}15`,
                                            }}
                                        >
                                            <Icon size={18} style={{ color }} />
                                        </div>
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`glass-card p-6 ml-20 md:ml-0 md:w-[calc(50%-40px)] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span
                                                className="text-xs font-mono px-2 py-0.5 rounded-md"
                                                style={{ background: `${color}15`, color }}
                                            >
                                                {exp.type.toUpperCase()}
                                            </span>
                                            <span className="text-xs text-[var(--color-text-muted)]">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold mt-2">{exp.organization}</h3>
                                        <p className="text-sm text-[var(--color-accent)] mb-3">{exp.role}</p>
                                        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                                            {exp.description}
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {exp.skills.map((skill) => (
                                                <span key={skill} className="mono-tag text-[10px]">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                        {exp.certificate && (
                                            <a
                                                href={exp.certificate}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 mt-4 text-xs text-[var(--color-accent)] hover:text-white transition-colors"
                                            >
                                                View certificate
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
