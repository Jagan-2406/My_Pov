import { portfolioData } from '../data/portfolioData';
import { Target, Compass, BookOpen } from 'lucide-react';

export function About() {
  const { profile } = portfolioData;

  return (
    <section id="about" className="about-v2 py-24 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[var(--border)]">
          <div>
            <span className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase block mb-2">
              05 / STATEMENT
            </span>
            <h2 className="font-sans text-4xl sm:text-5xl font-light text-[var(--text)] tracking-tight">
              Philosophy & Engineering Mindset
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-secondary)] mt-4 md:mt-0 max-w-md">
            The principles governing how I approach software design, consistency, and problem-solving.
          </p>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-sans text-2xl sm:text-3xl font-light text-[var(--text)] leading-relaxed">
              "Technology has always fascinated me—not just how it works behind the screen, but how it can improve everyday life."
            </h3>

            <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
              {profile.statement}
            </p>

            <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
              {profile.mindset}
            </p>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-10">
            <div className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <div className="flex items-center gap-3 mb-2 text-[var(--accent)] font-mono text-xs font-semibold">
                <Target size={16} />
                <span>DISCIPLINE OVER INTENSITY</span>
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                Consistency in daily learning and progressive code refinement produces reliable software far better than sporadic sprints.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <div className="flex items-center gap-3 mb-2 text-[var(--accent)] font-mono text-xs font-semibold">
                <Compass size={16} />
                <span>ACCESSIBILITY FIRST</span>
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                Whether deploying AR simulations on ordinary Android smartphones or building real-time computer vision pipelines, software must meet users where they are.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <div className="flex items-center gap-3 mb-2 text-[var(--accent)] font-mono text-xs font-semibold">
                <BookOpen size={16} />
                <span>FULL-SPECTRUM CURIOSITY</span>
              </div>
              <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                Connecting deep technical paradigms: from low-level spatial geometry and physics to distributed backends and LLM prompting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
