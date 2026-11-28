import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, CodeXml, Globe, ChevronDown } from 'lucide-react';

const techLabels = ['JAVA', 'SPRING', 'REACT', 'MYSQL', 'UI / UX'];
const monoTags = ['JAVA.FULL_STACK', 'UI_UX.DESIGN', 'CSE.STUDENT'];

export default function Hero() {
    const cubeRef = useRef<HTMLDivElement>(null);


    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center pt-24 pb-16"
        >
            <div className="section-container w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Left Content */}
                    <div className="max-w-2xl">
                        {/* Availability Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
                            style={{
                                background: 'rgba(52, 211, 153, 0.08)',
                                border: '1px solid rgba(52, 211, 153, 0.2)',
                            }}
                        >
                            <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
                            <span className="text-xs font-medium text-[#34d399] tracking-wide">
                                OPEN TO INTERNSHIPS & OPPORTUNITIES
                            </span>
                        </motion.div>

                        {/* Mono Tags */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-wrap gap-2 mb-6"
                        >
                            {monoTags.map((tag) => (
                                <span key={tag} className="mono-tag">{tag}</span>
                            ))}
                        </motion.div>

                        {/* Headline */}
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.5 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
                        >
                            <span className="text-[var(--color-text-primary)]">Ideas into impact — </span>
                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage: 'linear-gradient(135deg, #5eead4, #a78bfa, #f6c177)',
                                }}
                            >
                                Designing and building useful digital products.
                            </span>
                        </motion.h2>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            className="text-lg text-[var(--color-text-secondary)] max-w-xl mb-10 leading-relaxed"
                        >
                            I combine Java full-stack learning with thoughtful interface design to explore practical solutions for everyday problems.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.9 }}
                            className="flex flex-wrap gap-4 mb-8"
                        >
                            <a href="/portfolio.html#projects" className="btn-primary">
                                View My Work <ArrowRight size={16} />
                            </a>
                            <a
                                href="/Santosh-Turlapati-Resume.pdf"
                                className="btn-secondary"
                                download
                            >
                                <Download size={16} /> Download Resume
                            </a>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1 }}
                            className="flex gap-4"
                        >
                            {[
                                { icon: CodeXml, href: 'https://github.com/SantoshTurlapati', label: 'GitHub' },
                                { icon: Globe, href: 'https://www.linkedin.com/in/n-v-s-s-santosh-turlapati-325259322/', label: 'LinkedIn' },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="p-3 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-white hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-glass)] transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: 3D Cube */}
                    <motion.div
                        ref={cubeRef}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="hidden lg:flex items-center justify-center relative"
                        style={{ perspective: '900px' }}
                    >
                        <div
                            className="relative w-64 h-64 cube-spin"
                            style={{
                                transformStyle: 'preserve-3d',
                                transform: 'rotateX(-20deg) rotateY(35deg)',
                            }}
                        >
                            {/* Cube faces */}
                            {[
                                { transform: 'translateZ(128px)', label: techLabels[0], bg: 'rgba(94,234,212,0.08)', borderColor: 'rgba(94,234,212,0.25)' },
                                { transform: 'rotateY(180deg) translateZ(128px)', label: techLabels[1], bg: 'rgba(167,139,250,0.08)', borderColor: 'rgba(167,139,250,0.25)' },
                                { transform: 'rotateY(90deg) translateZ(128px)', label: techLabels[2], bg: 'rgba(56,189,248,0.08)', borderColor: 'rgba(56,189,248,0.25)' },
                                { transform: 'rotateY(-90deg) translateZ(128px)', label: techLabels[3], bg: 'rgba(245,158,11,0.08)', borderColor: 'rgba(245,158,11,0.25)' },
                                { transform: 'rotateX(90deg) translateZ(128px)', label: techLabels[4], bg: 'rgba(192,132,252,0.08)', borderColor: 'rgba(192,132,252,0.25)' },
                                { transform: 'rotateX(-90deg) translateZ(128px)', label: '', bg: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' },
                            ].map((face, i) => (
                                <div
                                    key={i}
                                    className="absolute inset-0 flex items-center justify-center rounded-2xl"
                                    style={{
                                        transform: face.transform,
                                        background: face.bg,
                                        border: `1px solid ${face.borderColor}`,
                                        backdropFilter: 'blur(12px)',
                                        backfaceVisibility: 'hidden',
                                    }}
                                >
                                    <span className="font-mono text-lg font-semibold tracking-widest text-white/80">
                                        {face.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs font-mono text-[var(--color-text-muted)] tracking-widest">
                        SCROLL TO EXPLORE
                    </span>
                    <motion.div
                        animate={{ y: [0, 6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ChevronDown size={16} className="text-[var(--color-text-muted)]" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
