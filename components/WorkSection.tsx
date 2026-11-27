'use client';

import React from 'react';
import { ProjectCard, type ProjectItem } from './ProjectCard';
import { OrbitGraphic } from './OrbitGraphic';
import type { Locale } from '@/lib/dictionary';

interface WorkSectionProps {
  locale: Locale;
  dict: {
    title: string;
    subtitle: string;
    viewProject: string;
    dashboardBadge?: string;
    livePreview: string;
    closeModal: string;
    clientMajor: string;
    keyFeatures: string;
    projects: ProjectItem[];
  };
}

export function WorkSection({ locale, dict }: WorkSectionProps) {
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

        {/* Responsive 16:9 Grid */}
        <div
          id="work-masonry-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {dict.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              viewButtonLabel={dict.viewProject}
              dashboardBadgeLabel={
                dict.dashboardBadge || (isRtl ? 'لوحة تحكم' : 'Dashboard')
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
