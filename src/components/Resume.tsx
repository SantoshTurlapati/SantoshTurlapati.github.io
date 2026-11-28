import { motion } from 'framer-motion';
import { FileText, GraduationCap, Code2, FolderGit2, Download } from 'lucide-react';

const highlights = [
    { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE · 3rd Year' },
    { icon: Code2, label: 'Focus', value: 'Java Full Stack · UI/UX' },
    { icon: FolderGit2, label: 'Projects', value: 'Individual & team builds' },
];

export default function Resume() {
    return (
        <section id="resume" className="py-24 relative">
            <div className="section-container">
                <div className="max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label text-center">PROFILE_OVERVIEW</motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading text-center mb-4">A snapshot of my <span className="text-[var(--color-accent)]">journey.</span></motion.h2>
                    <p className="text-[var(--color-text-secondary)] text-center max-w-xl mx-auto mb-10">A quick overview of my education, development focus, and project experience.</p>
                    <div className="glass-card p-7 sm:p-9">
                        <div className="flex items-center gap-3 mb-8"><FileText className="text-[var(--color-accent)]" /><div><h3 className="font-semibold">Santosh Turlapati</h3><p className="text-xs text-[var(--color-text-muted)]">Java Full Stack Developer · UI/UX Designer · CSE Student</p></div></div>
                        <div className="grid sm:grid-cols-3 gap-4">
                            {highlights.map(({ icon: Icon, label, value }) => <div key={label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid var(--color-border)' }}><Icon size={18} className="text-[var(--color-accent)] mb-3" /><span className="block text-xs text-[var(--color-text-muted)] mb-1">{label}</span><span className="text-sm font-medium">{value}</span></div>)}
                        </div>
                        <a
                            href="/Santosh-Turlapati-Resume.pdf"
                            download
                            className="btn-primary mt-7"
                        >
                            <Download size={16} />
                            Download Resume
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
