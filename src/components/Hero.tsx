import { Suspense, lazy } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

const HeroCanvas = lazy(() => import('./Hero/HeroCanvas'));

export function Hero() {
  const { profile } = portfolioData;
  return <section className="hero-v2 relative min-h-[92vh] overflow-hidden pt-28 pb-16">
    <Suspense fallback={<div className="absolute inset-0" />}><HeroCanvas /></Suspense>
    <div className="hero-v2-shell relative z-10 mx-auto max-w-7xl px-6 md:px-10">
      <div className="hero-v2-topline"><span>00 / PERSONAL SYSTEMS INDEX</span><span>CHENNAI / 13.08° N, 80.27° E</span></div>
      <div className="hero-v2-grid">
        <div className="hero-v2-copy">
          <div className="hero-kicker"><i /> AVAILABLE FOR INTERNSHIPS & COLLABORATIONS</div>
          <p className="hero-name">Jagan V N</p>
          <h1><span>Capture The Unseen POV.</span></h1>
          <p className="hero-v2-lead">{profile.role} working across practical software, regional-language AI, and spatial computing.</p>
          <p className="hero-v2-note">Curious about what happens when engineering meets a real human problem. I turn that question into usable products.</p>
          <div className="hero-v2-actions"><a href="#work" className="hero-primary">READ THE WORK <ArrowDownRight size={16} /></a><a href={profile.contacts.resumeFile} target="_blank" rel="noreferrer" className="hero-tertiary"><FileText size={15} /> RESUME</a></div>
          <div className="hero-v2-links"><a href={`mailto:${profile.contacts.email}`}><Mail size={15} /> {profile.contacts.email}</a><span>—</span><a href={profile.contacts.github} target="_blank" rel="noreferrer"><GithubIcon /> GITHUB</a><a href={profile.contacts.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LINKEDIN</a></div>
        </div>
        <div className="hero-contact-rail" aria-label="Contact and social links">
          <a className="hero-email" href={`mailto:${profile.contacts.email}`}><Mail size={16} /><span><small>EMAIL ME</small>{profile.contacts.email}</span></a>
          <a href={profile.contacts.github} target="_blank" rel="noreferrer"><GithubIcon /><span>GITHUB</span></a>
          <a href={profile.contacts.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /><span>LINKEDIN</span></a>
        </div>
        <aside className="hero-work-board" aria-label="Selected project signals">
          <div className="signal-board-head"><span>SELECTED PROJECT SIGNALS</span><span className="signal-live"><i /> BUILT &amp; DEPLOYED</span></div>
          <div className="signal-board-main"><span className="signal-index">JAGAN V N / 2026</span><strong>Software with<br /><em>evidence</em><br />behind it.</strong><p>Three real builds spanning scheduling, AR safety training, and AI surveillance.</p></div>
          <div className="signal-board-list">
            <div><span>01</span><b>APPOINTMENT SYSTEM</b><small>React, Node &amp; MongoDB — 1st Prize / ₹25,000.</small></div>
            <div><span>02</span><b>EARTHQUAKE AR</b><small>Unity + ARCore simulation for public preparedness.</small></div>
            <div><span>03</span><b>BRAIN OF SENSORS</b><small>YOLOv11 + OpenCV real-time incident prioritization.</small></div>
          </div>
          <a href="#work" className="signal-board-link">EXPLORE THE BUILDS <ArrowUpRight size={14} /></a>
        </aside>
        <aside className="hero-signal-board" aria-label="Engineering focus areas">
          <div className="signal-board-head"><span>FIELD NOTES / 2026</span><span className="signal-live"><i /> LIVE</span></div>
          <div className="signal-board-main"><span className="signal-index">JVN—01</span><strong>From<br /><em>vision</em><br />to space.</strong><p>Three directions, one through-line: making complex systems feel more human.</p></div>
          <div className="signal-board-list"><div><span>01</span><b>FULL-STACK</b><small>Reliable flows, secure APIs, clear states.</small></div><div><span>02</span><b>COMPUTER VISION</b><small>YOLOv11 detection, urgency scoring, live telemetry.</small></div><div><span>03</span><b>SPATIAL COMPUTING</b><small>AR simulations for public safety.</small></div></div>
          <a href="#about" className="signal-board-link">SEE HOW I THINK <ArrowUpRight size={14} /></a>
        </aside>
      </div>
      <div className="hero-v2-bottom"><span>SCROLL TO EXPLORE</span><span>JAGAN V N / AI & DATA SCIENCE ENGINEER</span><span>BUILDING / LEARNING / EXPLORING</span></div>
    </div>
  </section>;
}

export default Hero;
