"use client";

import { projects, type Project } from "@/data/portfolio";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { FaGithub, FaArrowRight, FaFigma } from "react-icons/fa6";
import { useId, useRef, useState } from "react";
import Image from "next/image";

/** Native scroll-snap carousel: swiping is handled by the browser. */
function ImageSlider({ images, title, isPortrait }: { images: string[]; title: string; isPortrait: boolean }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: ((next + images.length) % images.length) * track.clientWidth });
  };

  const arrowClass =
    "w-12 h-12 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-slate-900 hover:bg-sky-500 hover:text-white transition-all shadow-lg cursor-pointer";

  return (
    <div className="relative w-full h-full group/slider">
      <div
        ref={trackRef}
        role="group"
        aria-label={`${title} screenshots`}
        tabIndex={0}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="no-scrollbar flex w-full h-full overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth -outline-offset-4 rounded-[2.5rem]"
      >
        {images.map((src, i) => (
          <div key={src} className="relative w-full h-full shrink-0 snap-center snap-always">
            <Image
              src={src}
              alt={`${title}, screenshot ${i + 1} of ${images.length}`}
              fill
              sizes={isPortrait ? "(max-width: 560px) 100vw, 512px" : "(max-width: 1072px) 100vw, 1024px"}
              className={`${isPortrait ? "object-contain" : "object-cover"} select-none`}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {/* Desktop Arrows */}
      <div className="absolute inset-0 hidden md:flex items-center justify-between px-4 opacity-0 group-hover/slider:opacity-100 group-focus-within/slider:opacity-100 transition-opacity pointer-events-none *:pointer-events-auto">
        <button type="button" aria-label={`Previous ${title} screenshot`} onClick={() => goTo(index - 1)} className={arrowClass}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button type="button" aria-label={`Next ${title} screenshot`} onClick={() => goTo(index + 1)} className={arrowClass}>
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 pointer-events-none">
        {images.map((src, i) => (
          <div
            key={src}
            className={`h-1 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-sky-500" : "w-1.5 bg-slate-300"}`}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  const isPortrait = project.orientation === 'portrait';
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="text-sky-500 font-black text-[10px] uppercase tracking-[0.4em]">0{index + 1}</span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-[9px] font-bold uppercase tracking-widest text-slate-500">
                {tag}
              </span>
            ))}
            {project.isPrivate && (
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-[9px] font-bold uppercase tracking-widest text-amber-600 flex items-center gap-1.5">
                <Lock className="w-2.5 h-2.5" />
                Private
              </span>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-4xl md:text-7xl font-black tracking-tight text-slate-900 uppercase">
            {project.title}
          </h3>
          <p className="text-slate-500 text-lg md:text-xl leading-relaxed max-w-2xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-sky-500 transition-all shadow-lg shadow-slate-900/10 cursor-pointer"
              >
                {project.githubUrl.includes('figma.com') ? (
                  <>
                    <FaFigma className="w-4 h-4" />
                    View Prototype
                  </>
                ) : (
                  <>
                    <FaGithub className="w-4 h-4" />
                    Source Code
                  </>
                )}
              </a>
            )}
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-900 text-[10px] font-black uppercase tracking-widest hover:border-sky-500 hover:text-sky-600 transition-all shadow-sm cursor-pointer"
              >
                <FaArrowRight className="w-3 h-3" />
                Live Demo
              </a>
            )}
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-sky-50 border border-sky-100 text-sky-600 text-[10px] font-black uppercase tracking-widest hover:bg-sky-500 hover:text-white transition-all shadow-sm cursor-pointer"
            >
              {isOpen ? 'Hide Process' : 'View Development Process'}
            </button>
          </div>
        </div>
      </div>

      <div>
        <div
          id={panelId}
          inert={!isOpen}
          className={`grid transition-all duration-500 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden min-h-0">
            <div className="border border-slate-200 bg-slate-50/50 rounded-[2.5rem] p-8 md:p-12 mb-10 max-w-5xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Left Column: Context & Reasoning */}
                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <h4 className="text-[10px] font-black text-sky-500 uppercase tracking-[0.3em] mb-3">Context & Problem</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{project.problemContext}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-sky-500 uppercase tracking-[0.3em] mb-3">Technical Architecture & Decisions</h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{project.techReasoning}</p>
                  </div>
                </div>

                {/* Right Column: Role & Key Contributions */}
                <div className="lg:col-span-5 space-y-8">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-1">My Role</span>
                    <span className="text-base font-black text-slate-900 uppercase tracking-tight block">{project.myRole}</span>
                    <span className="text-[9px] font-bold text-sky-500 uppercase tracking-widest block mt-2">{project.projectType}</span>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-sky-500 uppercase tracking-[0.3em] mb-4">Key Technical Contributions</h4>
                    <ul className="space-y-3">
                      {project.myContributions.map((contribution: string, idx: number) => (
                        <li key={idx} className="flex gap-3 text-slate-600 text-sm leading-relaxed font-medium">
                          <span className="text-sky-500 font-black">•</span>
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`relative overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-200 shadow-xl shadow-slate-200/50 hover:shadow-[0_0_60px_-15px_rgba(14,165,233,0.5)] transition-all duration-500 ${isPortrait ? 'aspect-[4/5] max-w-lg' : 'aspect-[16/9] max-w-5xl'}`}>
          <ImageSlider images={project.images} title={project.title} isPortrait={isPortrait} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full-stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend-systems', label: 'Backend & Systems' },
    { id: 'uiux-mobile', label: 'UI/UX & Mobile' },
    { id: 'ai-data', label: 'AI & Data' },
  ];
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="work" className="py-32 px-6 bg-white">
      <div className="container max-w-7xl mx-auto">
        <div className="mb-16 space-y-4">
          <span className="text-sky-500 font-black text-xs uppercase tracking-[0.5em]">Portfolio Highlights</span>
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] text-slate-900">
            Selected <br /> <span className="text-slate-300 opacity-60">Works.</span>
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-24 border-b border-slate-100 pb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20'
                  : 'bg-slate-50 border border-slate-200 text-slate-500 hover:border-sky-500 hover:text-sky-500'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-40">
          {filteredProjects.map((project, i) => (
            <div key={project.id} className="animate-fade-up">
              <ProjectItem project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
