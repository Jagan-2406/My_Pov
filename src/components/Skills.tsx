import { useState } from 'react';
import { ArrowUpRight, BarChart3, Brain, Braces, Cloud, Code2, Database, FileCode2, GitBranch, Glasses, MessageCircle, Server, Smartphone, Terminal, Volume2, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const icons = [Terminal, Code2, Brain, Glasses, Database, Cloud, Wrench];

function getSkillIcon(skill: string): LucideIcon {
  const value = skill.toLowerCase();
  if (value.includes('python') || value.includes('java') || value.includes('c#') || value.includes('javascript')) return FileCode2;
  if (value.includes('html') || value.includes('css') || value.includes('sql') || value.includes('typescript')) return Braces;
  if (value.includes('react') || value.includes('tailwind') || value.includes('vite') || value.includes('responsive')) return Code2;
  if (value.includes('node') || value.includes('express') || value.includes('flask')) return Server;
  if (value.includes('mongo') || value.includes('postgres') || value.includes('mysql') || value.includes('sqlite')) return Database;
  if (value.includes('nlp') || value.includes('claude') || value.includes('machine learning') || value.includes('deep learning') || value.includes('vision') || value.includes('gen ai') || value.includes('llm') || value.includes('agentic')) return Brain;
  if (value.includes('speech') || value.includes('gtts')) return Volume2;
  if (value.includes('analysis') || value.includes('power bi')) return BarChart3;
  if (value.includes('unity') || value.includes('ar core') || value.includes('arcore') || value.includes('spatial')) return Glasses;
  if (value.includes('android')) return Smartphone;
  if (value.includes('git') || value.includes('github')) return GitBranch;
  if (value.includes('aws') || value.includes('vercel') || value.includes('render') || value.includes('supabase') || value.includes('netlify')) return Cloud;
  if (value.includes('data')) return MessageCircle;
  return Wrench;
}

export function Skills() {
  const { skillCategories } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = skillCategories[activeIndex];
  const Icon = icons[activeIndex] ?? Terminal;
  return <section id="skills" className="skills-v2 section-rule"><div className="container">
    <div className="section-heading"><div><span className="section-index">03 / TOOLKIT</span><h2>A toolkit built<br /><em>around outcomes.</em></h2></div><p>Not a list of buzzwords. These are the tools I reach for when I need to make an idea reliable, legible, and useful.</p></div>
    <div className="skills-console"><div className="skills-index">{skillCategories.map((group, index) => <button key={group.category} className={activeIndex === index ? 'active' : ''} onClick={() => setActiveIndex(index)}><span>0{index + 1}</span><strong>{group.category}</strong><ArrowUpRight size={14} /></button>)}</div><div className="skills-detail"><div className="skills-detail-head"><div><span className="section-index">ACTIVE DOMAIN / 0{activeIndex + 1}</span><h3><Icon size={22} /> {active.category}</h3></div><span className="skills-count">{active.skills.length} CORE TOOLS</span></div><p>{active.description}</p><div className="skills-tags">{active.skills.map((skill) => { const SkillIcon = getSkillIcon(skill); return <span key={skill}><SkillIcon aria-hidden="true" />{skill}</span>; })}</div><div className="skills-principle"><span>WORKING PRINCIPLE</span><b>{activeIndex === 0 ? 'Start with fundamentals. Make the abstraction earn its place.' : activeIndex === 2 ? 'Make intelligence understandable, testable, and humane.' : activeIndex === 3 ? 'Use the environment as an interface, not just a background.' : 'Choose the simplest reliable path from input to outcome.'}</b></div></div></div>
  </div></section>;
}

export default Skills;
