import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText } from 'lucide-react';
import { certificates, certificateCategories } from '../data/certificates';

export default function Certifications() {
    const [category, setCategory] = useState('all');
    const visibleCertificates = category === 'all'
        ? certificates
        : certificates.filter((certificate) => certificate.category === category);

    return (
        <section id="certifications" className="py-24 relative">
            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">PROOF_OF_LEARNING</motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading mb-4">Learning, one step at a time.</motion.h2>
                <p className="text-[var(--color-text-secondary)] mb-10 max-w-xl">Verified participation and internship records.</p>

                <div className="flex flex-wrap gap-2 mb-10">
                    {certificateCategories.map((item) => (
                        <button
                            key={item.value}
                            onClick={() => setCategory(item.value)}
                            className={`px-4 py-2 text-sm rounded-lg border transition-all cursor-pointer ${category === item.value
                                ? 'text-[#09090b] bg-[var(--color-accent)] border-[var(--color-accent)]'
                                : 'text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-white hover:border-[var(--color-border-hover)]'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {visibleCertificates.map((certificate, index) => (
                        <motion.article
                            key={certificate.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ delay: index * 0.08 }}
                            className="glass-card p-6 flex flex-col"
                        >
                            <div className="mb-5 overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
                                <iframe
                                    src={`${certificate.credentialLink}#page=1&view=Fit&toolbar=0&navpanes=0`}
                                    title={`${certificate.title} certificate preview`}
                                    loading="lazy"
                                    className="block h-48 w-full"
                                />
                            </div>
                            <span className="text-xs font-mono text-[var(--color-accent)] mb-2">{certificate.organization}</span>
                            <h3 className="text-lg font-semibold mb-2">{certificate.title}</h3>
                            <p className="text-sm text-[var(--color-text-muted)] mb-5">{certificate.date}</p>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                                {certificate.credentialId ? <span className="text-xs text-[var(--color-text-muted)]">Credential: {certificate.credentialId}</span> : <span className="text-xs text-[var(--color-text-muted)]">Certificate document</span>}
                                <a
                                    href={certificate.credentialLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:text-white transition-colors"
                                >
                                    <FileText size={15} />
                                    View PDF
                                    <ExternalLink size={13} />
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
