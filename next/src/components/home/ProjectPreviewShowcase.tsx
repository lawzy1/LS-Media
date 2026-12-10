'use client';
import React, { useState } from 'react';
import { ArrowRight, Sparkles, Eye } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../../data/projectsData';
import { useMockStore } from '../../data/mockStore';

interface ProjectPreviewShowcaseProps {
  onOpenProjectBrochure: (project: PortfolioProject, triggerEl: HTMLElement | null) => void;
}

export const ProjectPreviewShowcase: React.FC<ProjectPreviewShowcaseProps> = ({
  onOpenProjectBrochure,
}) => {
  const { setCurrentRoute } = useMockStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: '3d_rendering', label: '3D rendering' },
    { id: 'photo_retouch', label: 'Photo & video editing' },
    { id: 'virtual_staging', label: 'Virtual staging' },
    { id: 'floorplans', label: 'Floor plans' },
  ];

  const filteredProjects = PORTFOLIO_PROJECTS.filter((proj) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === '3d_rendering') {
      return proj.category === '3d_exterior' || proj.category === '3d_interior';
    }
    return proj.category === selectedCategory;
  });

  return (
    <section id="see-our-work" className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E4DED5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4 border-b border-[#E4DED5] pb-6">
          <div>
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.15]">
              Project preview
            </h2>
            <p className="text-[15px] text-[#5E6461] mt-1 font-normal">
              Click any project to view its online brochure and photo set.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="hidden md:block text-[15px] text-[#5E6461] font-normal leading-[1.6]">
              Take a closer look at what's possible.
            </p>
            <button
              type="button"
              onClick={() => setCurrentRoute('/du-an')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-white border border-[#E4DED5] hover:bg-[#F2EDE5] text-[14px] font-semibold text-[#253331] transition-colors cursor-pointer"
            >
              <span>View full portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#3E6665]" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 mb-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-1.5 rounded-[6px] text-[14px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#3E6665] text-white font-semibold shadow-xs'
                    : 'bg-white text-[#253331] hover:bg-[#F2EDE5] border border-[#E4DED5]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Project Grid matching Our Works */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={(e) => onOpenProjectBrochure(project, e.currentTarget)}
              className="group cursor-pointer flex flex-col justify-between rounded-[10px] overflow-hidden border border-[#E4DED5] hover:border-[#3E6665]/50 transition-all p-5 bg-white shadow-2xs hover:shadow-xs"
            >
              <div>
                <div className="relative w-full aspect-[16/10] rounded-[8px] overflow-hidden bg-[#F2EDE5] mb-4">
                  <img decoding="async"
                    src={project.mainImage}
                    alt={project.title}
                    loading="lazy"
                    className={`w-full h-full ${
                      project.category === 'floorplans' ? 'object-contain p-3' : 'object-cover'
                    } transition-transform duration-500 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-xs font-medium flex items-center gap-1.5">
                    {project.isSampleProject ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-[#E9653B]" />
                        <span>Sample project</span>
                      </>
                    ) : (
                      <span>{project.categoryLabel}</span>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3.5 py-1.5 rounded-[8px] bg-white text-[#253331] text-xs font-semibold shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4 text-[#3E6665]" /> Open brochure
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#253331] group-hover:text-[#3E6665] transition-colors leading-[1.3]">
                    {project.title}
                  </h3>
                  <p className="text-[13.5px] text-[#5E6461] font-normal">
                    {project.categoryLabel} &bull; {project.propertyType}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4DED5] flex items-center justify-between text-[13px] text-[#3E6665] font-semibold">
                <span>View project &amp; specs</span>
                <ArrowRight className="w-4 h-4 text-[#3E6665] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
