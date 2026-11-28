import { motion } from 'framer-motion';
import { CodeXml, Globe, ArrowUpRight } from 'lucide-react';

const links = [
    { icon: CodeXml, label: 'GitHub', value: 'github.com/SantoshTurlapati', href: 'https://github.com/SantoshTurlapati', color: '#f4f4f5' },
    { icon: Globe, label: 'LinkedIn', value: 'Connect professionally', href: 'https://www.linkedin.com/in/n-v-s-s-santosh-turlapati-325259322/', color: '#38bdf8' },
];

export default function Contact() {
    return (
        <section id="contact" className="py-28 relative">
            <div className="section-container">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">GET_IN_TOUCH</motion.div>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="section-heading mb-4">
                        Let's build something <span className="text-[var(--color-accent)]">useful.</span>
                    </motion.h2>
                    <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto mb-12">Interested in collaborating, discussing projects, or connecting about opportunities? Find me here.</p>
                    <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
                        {links.map(({ icon: Icon, label, value, href, color }, i) => (
                            <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="glass-card p-6 flex items-center gap-4 text-left group">
                                <span className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${color}12`, border: `1px solid ${color}25` }}><Icon size={20} style={{ color }} /></span>
                                <span className="flex-1 min-w-0"><span className="block text-xs font-mono text-[var(--color-text-muted)] mb-1">{label.toUpperCase()}</span><span className="block text-sm truncate group-hover:text-[var(--color-accent)]">{value}</span></span>
                                <ArrowUpRight size={16} className="text-[var(--color-text-muted)] group-hover:text-white" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
