'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import type { Locale } from '@/lib/dictionary';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  highlights?: string[];
}

interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
  viewButtonLabel: string;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

export function ProjectCard({
  project,
  viewButtonLabel,
  onSelect,
  index,
}: ProjectCardProps) {
  // Staggered portrait aspect ratios for a rich masonry rhythm
  const portraitAspects = [
    'aspect-[3/4.2]',
    'aspect-[3/4.6]',
    'aspect-[3/3.9]',
    'aspect-[3/4.4]',
    'aspect-[3/4.8]',
    'aspect-[3/4.1]',
  ];
  const cardAspect = portraitAspects[index % portraitAspects.length];

  return (
    <div
      id={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.1] hover:border-[#9E468F]/80 transition-all duration-300 hover:shadow-[0_14px_40px_rgba(158,70,143,0.35)] hover:-translate-y-1.5 mb-4 sm:mb-6 break-inside-avoid cursor-pointer select-none"
    >
      {/* Widget Header Bar with minimal window indicators */}
      <div className="flex items-center justify-between px-3 py-2 bg-black/40 border-b border-white/[0.07] backdrop-blur-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#FF2222]/80 transition-colors duration-300" />
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#E5B54F]/80 transition-colors duration-300" />
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#27C93F]/80 transition-colors duration-300" />
        </div>
        <div className="h-1.5 w-12 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors" />
      </div>

      {/* Portrait Image Container */}
      <div className={`relative w-full ${cardAspect} overflow-hidden bg-[#0c0517]`}>
        <Image
          src={project.image}
          alt={project.title || 'Portfolio Project'}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05020e]/80 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Hover Overlay with "View Project" Button */}
        <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#05020e]/40 backdrop-blur-[2px] opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="btn-primary text-xs sm:text-sm font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-full inline-flex items-center gap-2 shadow-xl transform scale-95 group-hover:scale-100 transition-all duration-200 pointer-events-auto"
          >
            <span>{viewButtonLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Quick Action Pill (visible on small screens where hover isn't active) */}
        <div className="sm:hidden absolute bottom-2.5 inset-x-2.5 flex justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className="w-full text-center text-[11px] font-semibold py-1.5 px-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white/90 shadow-md flex items-center justify-center gap-1.5"
          >
            <span>{viewButtonLabel}</span>
            <ExternalLink className="w-3 h-3 text-purple-300" />
          </button>
        </div>
      </div>
    </div>
  );
}

