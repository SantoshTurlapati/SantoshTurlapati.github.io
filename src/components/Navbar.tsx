import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';

const navLinks = [
    { label: 'Home', href: '#welcome' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Gallery', href: '#gallery' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const handleClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled
                        ? 'w-[min(92vw,900px)] py-2.5 px-5'
                        : 'w-[min(95vw,1100px)] py-3 px-6'
                    }`}
                style={{
                    background: 'rgba(9, 9, 11, 0.7)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: scrolled ? '16px' : '20px',
                }}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => document.querySelector('#welcome')?.scrollIntoView({ behavior: 'smooth' })}
                        className="font-mono text-sm font-semibold tracking-wider hover:text-[var(--color-accent)] transition-colors cursor-pointer"
                    >
                        SANTOSH.DEV
                    </button>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => handleClick(link.href)}
                                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${activeSection === link.href.slice(1)
                                        ? 'text-white'
                                        : 'text-[var(--color-text-secondary)] hover:text-white'
                                    }`}
                            >
                                {activeSection === link.href.slice(1) && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 rounded-lg"
                                        style={{ background: 'rgba(255,255,255,0.07)' }}
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Resume CTA + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <a
                            href="/Santosh-Turlapati-Resume.pdf"
                            download
                            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-[var(--color-border)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-glass)] transition-all"
                        >
                            <FileText size={14} />
                            Resume
                        </a>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 rounded-lg hover:bg-[var(--color-bg-glass)] transition-colors cursor-pointer"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 md:hidden"
                        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setMobileOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="absolute right-0 top-0 h-full w-72 p-8 flex flex-col gap-2"
                            style={{
                                background: 'rgba(15,15,19,0.95)',
                                borderLeft: '1px solid rgba(255,255,255,0.08)',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="font-mono text-xs text-[var(--color-text-muted)] mb-6 tracking-wider">
                                NAVIGATION
                            </div>
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => handleClick(link.href)}
                                    className={`text-left py-3 px-4 rounded-xl text-lg font-medium transition-all cursor-pointer ${activeSection === link.href.slice(1)
                                            ? 'text-white bg-[var(--color-bg-glass)]'
                                            : 'text-[var(--color-text-secondary)] hover:text-white hover:bg-[var(--color-bg-glass)]'
                                        }`}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                            <div className="mt-auto pt-6 border-t border-[var(--color-border)]">
                                <a
                                    href="/Santosh-Turlapati-Resume.pdf"
                                    download
                                    className="btn-primary w-full justify-center"
                                >
                                    <FileText size={16} />
                                    Download Resume
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
