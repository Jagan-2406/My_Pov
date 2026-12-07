import { useState } from 'react';
import { ArrowUpRight, Award, CheckCircle2, GraduationCap, ShieldCheck, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CertificatePreview from './CertificatePreview';

export function Achievements() {
  const { achievements, certifications, profile } = portfolioData;
  const [previewCert, setPreviewCert] = useState<{ title: string; issuer: string; imageSrc?: string } | null>(null);
  return <section id="honors" className="honors-v2 section-rule"><div className="container">
    <div className="section-heading"><div><span className="section-index">04 / HONORS & CREDENTIALS</span><h2>Proof of the<br /><em>practice.</em></h2></div><p>Recognition, formal learning, and the small signals that show how the work has been tested beyond a personal project.</p></div>
    <div className="honor-feature-grid">{achievements.map((item, index) => <article className={`honor-feature honor-feature-${index + 1}`} key={item.title}><div className="honor-feature-top"><span>0{index + 1} / RECOGNITION</span><span>{item.year}</span></div><Trophy size={24} /><h3>{item.title}</h3><p className="honor-issuer">{item.issuer}</p><p>{item.highlight}</p><div className="honor-footer"><span className="honor-badge">{item.badge}</span>{item.certificateImage && <button type="button" className="honor-cert-link" onClick={() => setPreviewCert({ title: item.title, issuer: item.issuer, imageSrc: item.certificateImage })} aria-label={`View ${item.title} certificate`}><Award size={14} /> VIEW CERTIFICATE <ArrowUpRight size={14} /></button>}</div></article>)}</div>
    <div className="education-strip"><div className="education-icon"><GraduationCap size={22} /></div><div><span className="section-index">CURRENTLY STUDYING</span><h3>{profile.education.degree}</h3><p>{profile.education.institution} <span>•</span> {profile.education.timeline}</p></div><strong>{profile.education.cgpa}</strong></div>
    <div className="credential-heading"><div><ShieldCheck size={18} /><span>VERIFIED INDUSTRY CREDENTIALS</span></div><p>Select any credential to open its preview.</p></div>
    <div className="credential-grid">{certifications.map((cert) => <article className="credential-card" key={cert.title}><div className="credential-icon"><CheckCircle2 size={18} /></div><div className="credential-copy"><span>{cert.category} / {cert.year}</span><h3>{cert.title}</h3><p>{cert.issuer}</p></div><button onClick={() => setPreviewCert({ title: cert.title, issuer: cert.issuer, imageSrc: cert.certificateImage })} aria-label={`View ${cert.title} certificate`}><ArrowUpRight size={16} /></button></article>)}</div>
  </div><CertificatePreview isOpen={previewCert !== null} title={previewCert?.title ?? ''} issuer={previewCert?.issuer ?? ''} imageSrc={previewCert?.imageSrc} onClose={() => setPreviewCert(null)} /></section>;
}

export default Achievements;
