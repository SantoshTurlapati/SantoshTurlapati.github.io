import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import {
    CodeXml, Layout, Server, Database, Wrench, Palette,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
    'code-2': CodeXml,
    layout: Layout,
    server: Server,
    database: Database,
    wrench: Wrench,
    palette: Palette,
};

export default function Skills() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    return (
        <section id="skills" className="py-28 relative">
            <div className="section-container">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="section-label"
                >
                    TECH_ECOSYSTEM
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.1 }}
                    className="section-heading max-w-2xl mb-6"
                >
                    Technologies I work with
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.15 }}
                    className="text-[var(--color-text-secondary)] max-w-xl mb-16"
                >
                    An ecosystem of tools and technologies that power my full-stack development workflow.
                </motion.p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                        {skillCategories.map((cat, catIndex) => {
                            const Icon = iconMap[cat.icon] || CodeXml;
                            const isActive = activeCategory === cat.id;

                            return (
                                <motion.div
                                    key={cat.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ delay: catIndex * 0.08 }}
                                    onHoverStart={() => setActiveCategory(cat.id)}
                                    onHoverEnd={() => setActiveCategory(null)}
                                    className="glass-card h-full min-w-0 p-6 relative overflow-hidden group cursor-default"
                                    style={{
                                        borderColor: isActive ? `${cat.color}40` : undefined,
                                    }}
                                >
                                    {/* Glow */}
                                    <div
                                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                        style={{
                                            background: `radial-gradient(circle at 50% 0%, ${cat.color}10 0%, transparent 70%)`,
                                        }}
                                    />

                                    {/* Icon + Title */}
                                    <div className="relative flex items-center gap-3 mb-5">
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                            style={{
                                                background: `${cat.color}15`,
                                                border: `1px solid ${cat.color}30`,
                                            }}
                                        >
                                            <Icon size={20} style={{ color: cat.color }} />
                                        </div>
                                        <h3 className="font-semibold text-base">{cat.title}</h3>
                                    </div>

                                    {/* Skills */}
                                    <div className="relative flex flex-wrap gap-2">
                                        {cat.skills.map((skill) => (
                                            <span
                                                key={skill.name}
                                                className="px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-300"
                                                style={{
                                                    background: isActive ? `${cat.color}15` : 'rgba(255,255,255,0.04)',
                                                    border: `1px solid ${isActive ? `${cat.color}30` : 'rgba(255,255,255,0.06)'}`,
                                                    color: isActive ? cat.color : 'var(--color-text-secondary)',
                                                }}
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                </div>
            </div>
        </section>
    );
}
