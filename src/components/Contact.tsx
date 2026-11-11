import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MessageSquare, FileText, Check, Copy, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.contacts.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact-v2 py-24 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-16 pb-6 border-b border-[var(--border)]">
          <span className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase block mb-2">
            06 / CONTACT
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-light text-[var(--text)] tracking-tight max-w-3xl leading-tight">
            Interested in collaborating or discussing engineering opportunities?
          </h2>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Direct Channels */}
          <div className="lg:col-span-7 space-y-8">
            <p className="font-sans text-lg text-[var(--text-secondary)] leading-relaxed">
              I am actively open to internship roles, technical research collaborations, and full-stack software development projects.
            </p>

            {/* Email Copy Box */}
            <div className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-md bg-[var(--elevated)] text-[var(--accent)]">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="font-mono text-[11px] text-[var(--text-secondary)] uppercase block">
                    PRIMARY EMAIL
                  </span>
                  <a
                    href={`mailto:${profile.contacts.email}`}
                    className="font-mono text-sm sm:text-base text-[var(--text)] font-medium hover:text-[var(--accent)] transition-colors"
                  >
                    {profile.contacts.email}
                  </a>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="px-4 py-2 rounded-md bg-[var(--elevated)] border border-[var(--border)] text-xs font-mono text-[var(--text)] hover:border-[var(--accent)] transition-colors flex items-center gap-2"
              >
                {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>

            {/* Direct Connect Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp */}
              <a
                href={profile.contacts.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare size={18} className="text-emerald-500" />
                  <div>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)] uppercase block">
                      WHATSAPP / TELEGRAM
                    </span>
                    <span className="font-mono text-xs text-[var(--text)] font-semibold">
                      {profile.contacts.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
              </a>

              {/* Phone */}
              <a
                href={`tel:${profile.contacts.phone}`}
                className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[var(--accent)]" />
                  <div>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)] uppercase block">
                      TELEPHONE
                    </span>
                    <span className="font-mono text-xs text-[var(--text)] font-semibold">
                      {profile.contacts.phone}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
              </a>
            </div>
          </div>

          {/* Social Profiles & Resume */}
          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-10">
            <span className="font-mono text-xs text-[var(--text-secondary)] uppercase tracking-wider block">
              NETWORK & PROFILES
            </span>

            <div className="space-y-3">
              <a
                href={profile.contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text)]">
                  <LinkedinIcon className="text-blue-500" />
                  <span>LinkedIn Profile</span>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
              </a>

              <a
                href={profile.contacts.github}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text)]">
                  <GithubIcon />
                  <span>GitHub Repositories</span>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
              </a>

              <a
                href={profile.contacts.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-lg bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-[var(--text)]">
                  <TwitterIcon className="text-sky-400" />
                  <span>Twitter / X</span>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)]" />
              </a>
            </div>

            <div className="pt-4">
              <a
                href={profile.contacts.resumeFile}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-lg bg-[var(--accent)] text-[var(--color-dark-bg)] font-mono text-xs font-semibold tracking-wider hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <FileText size={15} />
                DOWNLOAD OFFICIAL RESUME (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Contact;
