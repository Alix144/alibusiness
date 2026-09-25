'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { ProjectCard, type ProjectItem } from './ProjectCard';
import { OrbitGraphic } from './OrbitGraphic';
import type { Locale } from '@/lib/dictionary';

interface WorkSectionProps {
  locale: Locale;
  dict: {
    title: string;
    subtitle: string;
    viewProject: string;
    livePreview: string;
    closeModal: string;
    clientMajor: string;
    keyFeatures: string;
    projects: ProjectItem[];
  };
}

export function WorkSection({ locale, dict }: WorkSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const isRtl = locale === 'ar';

  return (
    <section id="work" className="relative py-16 sm:py-24">
      {/* Decorative Moon Orbiting Sun Graphic behind/beside the Work section */}
      <div
        aria-hidden="true"
        className={`absolute -top-16 sm:-top-24 z-0 pointer-events-none opacity-60 sm:opacity-90 ${
          isRtl
            ? 'left-[-80px] sm:left-[-120px] md:left-[-160px]'
            : 'right-[-80px] sm:right-[-120px] md:right-[-160px]'
        }`}
      >
        <OrbitGraphic />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Title and Thin Full-width Hairline */}
        <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div className="shrink-0">
            <h2
              id="work-section-title"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            >
              {dict.title}
            </h2>
            {/* Small decorative line-style underline */}
            <div className="line-style mt-2.5" />
          </div>

          {/* Thin full-width hairline divider running horizontally next to the title */}
          <div className="flex-1 h-[1px] bg-white/15" />
        </div>

        {/* Supporting subtitle */}
        <p className="text-sm sm:text-base text-white/70 max-w-2xl mb-8 sm:mb-12">
          {dict.subtitle}
        </p>

        {/* Masonry-style Grid: exactly 2 columns on mobile, 3 on md, 3 or 4 on lg/xl */}
        <div
          id="work-masonry-grid"
          className="columns-2 md:columns-3 lg:columns-3 xl:columns-4 gap-4 sm:gap-6"
        >
          {dict.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
              viewButtonLabel={dict.viewProject}
              onSelect={(p) => setSelectedProject(p)}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      {selectedProject && (
        <div
          id="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            id="project-modal-dialog"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e061d] border border-white/20 p-5 sm:p-8 shadow-2xl text-start"
          >
            {/* Close Button */}
            <button
              id="close-modal-btn"
              type="button"
              onClick={() => setSelectedProject(null)}
              className={`absolute top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors z-20 ${
                isRtl ? 'left-4' : 'right-4'
              }`}
              aria-label={dict.closeModal}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Banner */}
            <div className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden mb-6 bg-[#160b2e] border border-white/10">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e061d] via-transparent to-transparent" />
              <div
                className={`absolute bottom-3 ${
                  isRtl ? 'right-3' : 'left-3'
                } inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-purple-200 border border-white/20`}
              >
                {selectedProject.category}
              </div>
            </div>

            {/* Title & Role */}
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {selectedProject.title}
            </h3>
            <p className="text-sm sm:text-base text-purple-300 font-medium mt-1">
              {selectedProject.role}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-white/80 mt-4 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* Key Highlights */}
            {selectedProject.highlights && selectedProject.highlights.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <h4 className="text-xs sm:text-sm font-semibold text-white/90 uppercase tracking-wider mb-3">
                  {dict.keyFeatures}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-white/70"
                    >
                      <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack Tags */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-purple-200 border border-white/10 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
              >
                {dict.closeModal}
              </button>
              <a
                href="#packages"
                onClick={() => setSelectedProject(null)}
                className="btn-primary w-full sm:w-auto px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <span>{dict.livePreview}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
