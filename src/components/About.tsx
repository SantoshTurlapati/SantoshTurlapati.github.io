import { motion } from 'framer-motion';
import { GraduationCap, CodeXml, Lightbulb, Rocket } from 'lucide-react';

const infoCards = [
    {
        icon: GraduationCap,
        label: 'Education',
        title: 'B.Tech • CSE',
        subtitle: 'Narasaraopeta Engineering College',
        color: '#818cf8',
    },
    {
        icon: CodeXml,
        label: 'Focus',
        title: 'Java Full Stack',
        subtitle: 'Development',
        color: '#34d399',
    },
    {
        icon: Lightbulb,
        label: 'Interests',
        title: 'UI/UX • Web',
        subtitle: 'Creative interfaces',
        color: '#f59e0b',
    },
    {
        icon: Rocket,
        label: 'Mindset',
        title: 'Build • Learn',
        subtitle: 'Improve',
        color: '#f472b6',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
    return (
        <section id="about" className="py-28 relative">
            <div className="section-container">
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="section-label"
                >
                    ABOUT_ME
                </motion.div>

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: 0.1 }}
                    className="section-heading max-w-3xl mb-16"
                >
                    A developer who likes turning ideas into{' '}
                    <span className="text-[var(--color-accent)]">working products.</span>
                </motion.h2>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Description */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ delay: 0.2 }}
                    >
                        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                            I'm a Computer Science and Engineering student at Narasaraopeta Engineering College, currently in my third year. I'm interested in Java full-stack development and UI/UX design, with a focus on creating clear, useful digital experiences.
                        </p>
                        <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                            I enjoy turning ideas into working products, designing creative user interfaces, and solving real-world problems through technology. My projects range from college-management and parking workflows to community food-sharing and learning-resource platforms.
                        </p>
                        <p className="text-[var(--color-text-muted)] leading-relaxed">
                            I value learning by building, collaborating on team projects, and improving each iteration based on what works in practice.
                        </p>
                    </motion.div>

                    {/* Right: Info Cards */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {infoCards.map((card) => (
                            <motion.div
                                key={card.label}
                                variants={cardVariants}
                                className="glass-card p-6 group cursor-default"
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                                    style={{
                                        background: `${card.color}15`,
                                        border: `1px solid ${card.color}30`,
                                    }}
                                >
                                    <card.icon size={20} style={{ color: card.color }} />
                                </div>
                                <span className="text-xs font-mono text-[var(--color-text-muted)] tracking-wider block mb-1">
                                    {card.label}
                                </span>
                                <h3 className="text-base font-semibold mb-0.5">{card.title}</h3>
                                <p className="text-sm text-[var(--color-text-secondary)]">{card.subtitle}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
