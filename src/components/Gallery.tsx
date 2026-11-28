import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { galleryEvents } from '../data/events';

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <section id="gallery" className="py-24 relative">
            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-label">MOMENTS</motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading mb-4">The journey, in pictures.</motion.h2>
                <p className="text-[var(--color-text-secondary)] mb-12 max-w-xl">Campus views, college activities, team moments, and events.</p>

                {galleryEvents.map((event) => (
                    <div key={event.id}>
                        <div className="mb-5">
                            <h3 className="text-xl font-semibold">{event.title}</h3>
                            <p className="text-sm text-[var(--color-text-muted)]">{event.location} · {event.year}</p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {event.images.map((image, index) => (
                                <motion.button
                                    key={image}
                                    type="button"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{ delay: index * 0.06 }}
                                    onClick={() => setSelectedImage(image)}
                                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)] cursor-pointer"
                                    aria-label={`Open gallery image ${index + 1}`}
                                >
                                    <img
                                        src={image}
                                        alt={`${event.title} ${index + 1}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md p-4 sm:p-10 flex items-center justify-center"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                            aria-label="Close image"
                        >
                            <X size={20} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            src={selectedImage}
                            alt="Gallery preview"
                            className="max-w-full max-h-full rounded-xl object-contain"
                            onClick={(event) => event.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
