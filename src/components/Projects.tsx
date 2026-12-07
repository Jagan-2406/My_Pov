import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Download, ExternalLink, Layers, Radio, Trophy } from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolioData';
import { GithubIcon } from './Icons';

type Lens = 'what' | 'how' | 'why';
const lensCopy: Record<Lens, { label: string; eyebrow: string }> = {
  what: { label: 'WHAT', eyebrow: '01 / PURPOSE' },
  how: { label: 'HOW', eyebrow: '02 / SYSTEM' },
  why: { label: 'WHY', eyebrow: '03 / IMPACT' },
};

function ProjectSpecimen({ project, index }: { project: Project; index: number }) {
  return <div className={`specimen specimen-${index + 1}`} aria-label={`${project.title} system preview`}>
    <div className="specimen-topline"><span>LIVE SYSTEM / {project.number}</span><span><Radio size={11} /> SIGNAL STABLE</span></div>
    <div className="specimen-grid" />
    <div className="specimen-core"><span className="specimen-kicker">{project.category}</span><strong>{index === 0 ? 'BOOK / MATCH / CONFIRM' : index === 1 ? 'LISTEN / PARSE / SPEAK' : index === 2 ? 'SCAN / SIMULATE / PREPARE' : 'DETECT / CLASSIFY / ALERT'}</strong><div className="specimen-orbit orbit-one" /><div className="specimen-orbit orbit-two" /></div>
    <div className="specimen-stack" aria-hidden="true">{project.architecture.slice(0, 4).map((item, layerIndex) => <span key={item} style={{ '--layer': layerIndex } as React.CSSProperties}>{String(layerIndex + 1).padStart(2, '0')} / {item.split(' ')[0]}</span>)}</div>
    <div className="specimen-footline"><span>INPUT</span><i /><span>PROCESS</span><i /><span>OUTPUT</span></div>
  </div>;
}

function ProjectDetails({ project, lens }: { project: Project; lens: Lens }) {
  if (lens === 'how') return <div className="lens-content"><p className="lens-intro">A deliberately layered build that keeps the user-facing flow simple while the system handles the complexity underneath.</p><ol className="architecture-list">{project.architecture.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></div>;
  if (lens === 'why') return <div className="lens-content outcome-content"><div className="outcome-mark"><CheckCircle2 size={22} /></div><p className="outcome-label">KEY OUTCOME</p><p className="outcome-copy">{project.keyOutcome}</p>{project.award && <div className="award-line"><Trophy size={15} /> {project.award}</div>}</div>;
  return <div className="lens-content"><p className="lens-intro">{project.problemSolved}</p><p className="lens-note">{project.tagline}</p></div>;
}

export function Projects() {
  const { projects } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lens, setLens] = useState<Lens>('what');
  const project = projects[activeIndex];
  const progress = useMemo(() => `${((activeIndex + 1) / projects.length) * 100}%`, [activeIndex, projects.length]);
  const move = (direction: number) => setActiveIndex((current) => (current + direction + projects.length) % projects.length);

  return <section id="work" className="work-section section-rule"><div className="container">
    <div className="section-heading"><div><span className="section-index">01 / SELECTED WORK</span><h2>Built to be used.<br /><em>Designed to be understood.</em></h2></div><p>Four systems across full-stack engineering, Indic language AI, spatial computing, and AI surveillance. Browse the build by intent.</p></div>
    <div className="project-switcher" role="tablist" aria-label="Project selector">{projects.map((item, index) => <button key={item.id} role="tab" aria-selected={activeIndex === index} className={activeIndex === index ? 'active' : ''} onClick={() => { setActiveIndex(index); setLens('what'); }}><span>{item.number}</span><strong>{item.title}</strong><small>{item.tagline}</small></button>)}</div>
    <div className="project-stage"><div className="stage-visual"><ProjectSpecimen project={project} index={activeIndex} /><div className="stage-caption"><span>INTERACTIVE SPECIMEN</span><span>DRAG-FREE / PERFORMANCE FIRST</span></div></div><div className="stage-info"><div className="stage-meta"><span>{project.number} / {project.category}</span><span>{String(activeIndex + 1).padStart(2, '0')} OF {String(projects.length).padStart(2, '0')}</span></div><h3>{project.title}</h3><p className="project-tagline">{project.tagline}</p><div className="lens-tabs" role="tablist" aria-label="Project information categories"><span>EXPLORE</span>{(Object.keys(lensCopy) as Lens[]).map((key) => <button key={key} role="tab" aria-selected={lens === key} className={lens === key ? 'active' : ''} onClick={() => setLens(key)}>{lensCopy[key].label}</button>)}</div><div className="lens-panel"><span className="lens-eyebrow">{lensCopy[lens].eyebrow}</span><ProjectDetails project={project} lens={lens} /></div><div className="tech-line"><span>STACK</span><div>{project.technologies.slice(0, 5).map((tech) => <b key={tech}>{tech}</b>)}</div></div><div className="stage-actions">{project.liveUrl && <a className="button button-solid" href={project.liveUrl} target="_blank" rel="noreferrer">OPEN LIVE SYSTEM <ExternalLink size={14} /></a>}{project.apkUrl && <a className="button button-solid" href={project.apkUrl} target="_blank" rel="noreferrer">DOWNLOAD APK <Download size={14} /></a>}<a className="button button-quiet" href={project.githubUrl} target="_blank" rel="noreferrer"><GithubIcon /> SOURCE <ArrowUpRight size={14} /></a></div></div></div>
    <div className="project-footer"><div className="progress-track"><span style={{ width: progress }} /></div><div className="project-nav"><button onClick={() => move(-1)} aria-label="Previous project"><ChevronLeft size={17} /></button><button onClick={() => move(1)} aria-label="Next project"><ChevronRight size={17} /></button></div><span className="project-hint"><Layers size={13} /> SELECT A PROJECT TO CHANGE THE SIGNAL</span></div>
  </div></section>;
}

export default Projects;
