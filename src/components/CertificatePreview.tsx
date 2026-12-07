import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface CertificatePreviewProps {
  isOpen: boolean;
  title: string;
  issuer: string;
  imageSrc?: string;
  onClose: () => void;
}

export function CertificatePreview({ isOpen, title, issuer, imageSrc = '/certificates/certificate-placeholder.svg', onClose }: CertificatePreviewProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return <div className="certificate-modal" role="dialog" aria-modal="true" aria-label={`${title} certificate preview`} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="certificate-modal-card">
      <div className="certificate-modal-head"><div><span className="section-index">DOCUMENT PREVIEW</span><h3>{title}</h3><p>{issuer}</p></div><button onClick={onClose} aria-label="Close certificate preview"><X size={18} /></button></div>
      <div className="certificate-paper"><img src={imageSrc} alt={`${title} certificate`} /></div>
      <div className="certificate-modal-foot"><span>VERIFIED CREDENTIAL / <code>{issuer}</code></span><div><a href={imageSrc} target="_blank" rel="noreferrer" className="certificate-action"><ExternalLink size={14} /> OPEN IMAGE</a><a href={imageSrc} download className="certificate-action certificate-action-solid"><Download size={14} /> DOWNLOAD</a></div></div>
    </div>
  </div>;
}

export default CertificatePreview;
