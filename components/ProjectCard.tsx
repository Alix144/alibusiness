'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, LayoutDashboard } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: string;
  image: string;
  url?: string;
  hasDashboard?: boolean;
  description: string;
  tags: string[];
  highlights?: string[];
}

interface ProjectCardProps {
  project: ProjectItem;
  viewButtonLabel: string;
  dashboardBadgeLabel?: string;
}

export function ProjectCard({
  project,
  viewButtonLabel,
  dashboardBadgeLabel = 'Dashboard',
}: ProjectCardProps) {
  const href = project.url?.trim() || '#';
  const isPlaceholder = href === '#';

  return (
    <a
      id={`project-card-${project.id}`}
      href={href}
      target={isPlaceholder ? undefined : '_blank'}
      rel={isPlaceholder ? undefined : 'noopener noreferrer'}
      onClick={(e) => {
        if (isPlaceholder) {
          e.preventDefault();
        }
      }}
      aria-label={project.title}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.1] hover:border-[#9E468F]/80 transition-all duration-300 hover:shadow-[0_14px_40px_rgba(158,70,143,0.35)] hover:-translate-y-1.5 cursor-pointer select-none"
    >
      {/* Widget Header Bar with minimal window indicators & optional dashboard widget */}
      <div className="h-9 flex items-center justify-between px-3 bg-black/40 border-b border-white/[0.07] backdrop-blur-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#FF2222]/80 transition-colors duration-300" />
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#E5B54F]/80 transition-colors duration-300" />
          <span className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#27C93F]/80 transition-colors duration-300" />
        </div>
        {project.hasDashboard ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]">
            <LayoutDashboard className="w-2.5 h-2.5 shrink-0" />
            <span>{dashboardBadgeLabel}</span>
          </span>
        ) : (
          <div className="h-1.5 w-12 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors" />
        )}
      </div>

      {/* 16:9 Image Container */}
      <div className="relative w-full aspect-video overflow-hidden bg-[#0c0517]">
        <Image
          src={project.image}
          alt={project.title || 'Portfolio Project'}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05020e]/80 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Hover Overlay with "View Project" Indicator */}
        <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#05020e]/40 backdrop-blur-[2px] opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
          <span className="btn-primary text-xs sm:text-sm font-semibold px-4 py-2 sm:px-5 sm:py-2.5 rounded-full inline-flex items-center gap-2 shadow-xl transform scale-95 group-hover:scale-100 transition-all duration-200">
            <span>{viewButtonLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Mobile Quick Action Pill (visible on small screens where hover isn't active) */}
        <div className="sm:hidden absolute bottom-2.5 inset-x-2.5 flex justify-center">
          <span className="w-full text-center text-[11px] font-semibold py-1.5 px-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white/90 shadow-md flex items-center justify-center gap-1.5">
            <span>{viewButtonLabel}</span>
            <ExternalLink className="w-3 h-3 text-purple-300" />
          </span>
        </div>
      </div>
    </a>
  );
}

