import { CodeXml, Globe, Heart } from 'lucide-react';

const footerLinks = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/portfolio.html#projects' },
    { label: 'Certifications', href: '/portfolio.html#certifications' },
    { label: 'Gallery', href: '/portfolio.html#gallery' },
    { label: 'Resume', href: '/portfolio.html#resume' },
];

const socialLinks = [
    { icon: CodeXml, href: 'https://github.com/SantoshTurlapati', label: 'GitHub' },
    { icon: Globe, href: 'https://www.linkedin.com/in/n-v-s-s-santosh-turlapati-325259322/', label: 'LinkedIn' },
];

export default function Footer() {
    return (
        <footer
            className="py-16 border-t border-[var(--color-border)]"
            style={{ background: 'rgba(9,9,11,0.8)' }}
        >
            <div className="section-container">
                <div className="grid md:grid-cols-3 gap-12 mb-12">
                    {/* Branding */}
                    <div>
                        <h3 className="font-bold text-lg mb-1">SANTOSH TURLAPATI</h3>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                            Java Full Stack Developer | UI/UX Designer
                        </p>
                    </div>

                    {/* Nav Links */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
                        {footerLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-[var(--color-text-secondary)] hover:text-white transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Social */}
                    <div className="flex gap-3 md:justify-end">
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="p-2.5 rounded-xl border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-white hover:border-[var(--color-border-hover)] transition-all"
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-[var(--color-text-muted)]">
                        © 2026 Turlapati Naga Venkata Siva Sai Santosh
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                        Built with React & curiosity <Heart size={12} className="text-red-400" />
                    </p>
                </div>
            </div>
        </footer>
    );
}
