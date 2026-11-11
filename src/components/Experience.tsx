import { useState } from 'react';
import { Award, BriefcaseBusiness, CalendarDays, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificatePreview from './CertificatePreview';

export function Experience() {
  const { experience } = portfolioData;
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  return <section id="experience" className="experience-v2 section-rule"><div className="container">
    <div className="section-heading"><div><span className="section-index">02 / EXPERIENCE</span><h2>Where the work<br /><em>met the real world.</em></h2></div><p>Two internships that moved the work from classroom theory into production-minded systems and business decisions.</p></div>
    <div className="experience-timeline">{experience.map((item, index) => <article className="experience-row" key={item.role}>
      <div className="experience-marker"><span>0{index + 1}</span><i /></div>
      <div className="experience-period"><span>{item.duration}</span><small>{item.location}</small></div>
      <div className="experience-body"><div className="experience-company"><BriefcaseBusiness size={15} /> {item.company}<span className="experience-verified"><Award size={13} /> VERIFIED</span></div><h3>{item.role}</h3><p>{item.description}</p><div className="experience-skills">{item.skillsLearned.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
      <button className="experience-certificate" onClick={() => setPreviewIndex(index)}><span><Award size={16} /> VIEW CERTIFICATE</span><ArrowUpRight size={15} /></button>
    </article>)}</div>
    <div className="experience-note"><CalendarDays size={15} /><span>Currently building toward a B.Tech in Artificial Intelligence & Data Science, with a focus on practical systems that can leave the screen and matter to someone.</span></div>
  </div><CertificatePreview isOpen={previewIndex !== null} title={previewIndex !== null ? experience[previewIndex].role : ''} issuer={previewIndex !== null ? experience[previewIndex].company : ''} imageSrc={previewIndex !== null ? experience[previewIndex].certificateImage : undefined} onClose={() => setPreviewIndex(null)} /></section>;
}

export default Experience;
