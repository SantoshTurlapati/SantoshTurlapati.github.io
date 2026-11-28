import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import { Trophy, Brain, CodeXml, Award } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
    trophy: Trophy,
    brain: Brain,
    code: CodeXml,
    award: Award,
};

const colorMap: Record<string, string> = {
    Hackathon: '#818cf8',
    Quiz: '#34d399',
    Technical: '#f59e0b',
    Academic: '#f472b6',
};

export default function Achievements() {
    return (
        <section id="achievements" className="py-28 relative">
            <div className="section-container">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="section-label"
                >
                    MILESTONES
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.1 }}
                    className="section-heading max-w-2xl mb-6"
                >
                    Achievements &{' '}
                    <span className="text-[var(--color-accent)]">recognition</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.15 }}
                    className="text-[var(--color-text-secondary)] max-w-xl mb-16"
                >
                    Hackathon selections, quiz competitions, and technical milestones.
                </motion.p>

                {/* Achievement Cards */}
                <div className="grid sm:grid-cols-2 gap-6">
                    {achievements.map((ach, i) => {
                        const Icon = iconMap[ach.icon] || Award;
                        const color = colorMap[ach.category] || '#818cf8';

                        return (
                            <motion.div
                                key={ach.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="glass-card p-7 relative overflow-hidden group cursor-default"
                            >
                                {/* Spotlight */}
                                <div
                                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                                    style={{
                                        background: `radial-gradient(circle, ${color}15, transparent 70%)`,
                                    }}
                                />

                                {/* Year + Category */}
                                <div className="flex items-center justify-between mb-5 relative">
                                    <span
                                        className="font-mono text-3xl font-bold"
                                        style={{ color: `${color}30` }}
                                    >
                                        {ach.year}
                                    </span>
                                    <span
                                        className="text-[10px] font-mono px-3 py-1 rounded-lg"
                                        style={{ background: `${color}12`, color }}
                                    >
                                        {ach.category.toUpperCase()}
                                    </span>
                                </div>

                                {/* Icon + Content */}
                                <div className="relative">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                                        style={{
                                            background: `${color}12`,
                                            border: `1px solid ${color}25`,
                                        }}
                                    >
                                        <Icon size={22} style={{ color }} />
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">{ach.title}</h3>
                                    <p className="text-sm text-[var(--color-accent)] mb-3">
                                        {ach.organization}
                                    </p>
                                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                                        {ach.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
