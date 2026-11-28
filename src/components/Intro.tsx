import { motion } from 'framer-motion';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';

export default function Intro() {
  return (
    <section id="welcome" className="welcome-section relative min-h-screen flex items-center py-16">
      <div className="section-container w-full">
        <motion.div className="welcome-shell" initial={{ opacity: 0, y: 34, rotateX: 5 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
          <div className="welcome-copy">
            <span className="welcome-kicker"><Sparkles size={14}/> PERSONAL PORTFOLIO · 2026</span>
            <p className="welcome-eyebrow">HELLO, I'M</p>
            <h1>Santosh<br/><span>Turlapati.</span></h1>
            <p className="welcome-role">Java Full Stack Developer <i/> UI/UX Designer <i/> CSE Student</p>
            <p className="welcome-description">I enjoy designing thoughtful digital experiences and building practical applications that solve real-world problems through technology.</p>
            <div className="welcome-actions">
              <a className="btn-primary" href="/portfolio.html">Explore my portfolio <ArrowRight size={17}/></a>
              <a className="btn-secondary" href="https://github.com/SantoshTurlapati" target="_blank" rel="noreferrer"><Code2 size={17}/> GitHub</a>
            </div>
            <div className="welcome-footnote"><span className="status-dot"/> Always learning. Always building. Always improving.</div>
          </div>
          <motion.div className="welcome-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .2, duration: .8 }}>
            <div className="welcome-image-frame"><img src="/images/santosh-cover.png" alt="Santosh Turlapati — Java Full Stack Developer and CSE student" /></div>
            <div className="welcome-image-caption"><span>01 / INTRODUCTION</span><span>PORTFOLIO · 2026</span></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
