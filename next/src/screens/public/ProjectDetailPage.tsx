'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../../components/ui/Tr';
import React from 'react';
import { useMockStore } from '../../data/mockStore';
import { PORTFOLIO_PROJECTS } from '../../data/projectsData';
import { BeforeAfterViewer } from '../../components/ui/BeforeAfterViewer';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

interface ProjectDetailPageProps {
  projectId: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId }) => {
  const { tr } = useLanguage();
  const { setCurrentRoute } = useMockStore();
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 font-sans">
        <h1 className="text-2xl font-bold text-[#193332]">
          <Tr>Project Not Found</Tr>
        </h1>
        <p className="text-sm text-[#3E6665]">
          <Tr>The project you requested does not exist or has been relocated.</Tr>
        </p>
        <Button variant="primary" onClick={() => setCurrentRoute('/du-an')}>
          <Tr>Return to Portfolio</Tr>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-10 sm:py-16 font-sans max-w-5xl mx-auto px-4 sm:px-6">
      {/* Back button */}
      <div>
        <button
          type="button"
          onClick={() => setCurrentRoute('/du-an')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3E6665] hover:text-[#193332] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span><Tr>Back to Portfolio</Tr></span>
        </button>
      </div>

      {/* Header: Title, Category & Property Type only */}
      <div className="space-y-3 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] uppercase tracking-wider font-semibold text-[#3E6665] bg-[#3E6665]/10 px-2.5 py-1 rounded">
            <Tr>{project.categoryLabel}</Tr>
          </span>
          <span className="text-xs text-[#5E6461] bg-[#F2EDE5] px-2.5 py-1 rounded border border-[#E4DED5]">
            <Tr>{project.propertyType}</Tr>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-[#253331] tracking-tight">
          <Tr>{project.title}</Tr>
        </h1>

        {project.summary && (
          <p className="text-sm sm:text-base text-[#5E6461] leading-relaxed">
            <Tr>{project.summary}</Tr>
          </p>
        )}
      </div>

      {/* Before / After Comparison or Main Image */}
      {project.hasBeforeAfter && project.beforeImage && project.afterImage ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#5E6461]">
            <span className="font-semibold text-[#253331]"><Tr>Interactive Comparison:</Tr></span>
            <span className="font-mono text-[11px]"><Tr>Drag slider to inspect before &amp; after</Tr></span>
          </div>
          <BeforeAfterViewer
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel={project.beforeLabel || 'Input File / CAD'}
            afterLabel={project.afterLabel || 'Final Output'}
            defaultMode="slider"
          />
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden border border-[#E4DED5] shadow-xs">
          <img loading="lazy" decoding="async"
            src={project.mainImage}
            alt={tr(project.title as string)}
            className="w-full h-auto max-h-[640px] object-cover"
          />
        </div>
      )}

      {/* Gallery Images if any */}
      {project.galleryImages && project.galleryImages.length > 1 && (
        <div className="space-y-4 pt-4">
          <h2 className="text-lg font-semibold text-[#253331]"><Tr>Project Views</Tr></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.galleryImages.map((img, idx) => (
              <div key={idx} className="rounded-[8px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] aspect-16/10">
                <img decoding="async"
                  src={img}
                  alt={`${tr(project.title)} ${tr("view")} ${idx + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
