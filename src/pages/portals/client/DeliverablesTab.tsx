import React, { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { ImageViewer } from '../../../components/ui/ImageViewer';
import {
  Download,
  Eye,
  CheckCircle2,
  Filter,
} from 'lucide-react';

interface DeliverableItem {
  id: string;
  projectName: string;
  orderCode: string;
  filename: string;
  serviceType: string;
  url: string;
  resolution: string;
  fileSize: string;
  deliveredDate: string;
  colorCalibrated: boolean;
}

const MOCK_DELIVERABLES: DeliverableItem[] = [
  {
    id: 'deliv-1',
    projectName: 'De Keizer Canal Residence',
    orderCode: 'LSM-2026-0089',
    filename: 'DeKeizer_Exterior_CanalView_V1.jpg',
    serviceType: '3D Exterior Render',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    resolution: '5000 x 3333 px (300 DPI)',
    fileSize: '14.2 MB',
    deliveredDate: '2026-09-14',
    colorCalibrated: true,
  },
  {
    id: 'deliv-2',
    projectName: 'Prinsengracht Penthouse',
    orderCode: 'LSM-2026-0078',
    filename: 'Prinsengracht_LivingRoom_Retouched_Final.jpg',
    serviceType: 'Photo Editing',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    resolution: '4500 x 3000 px (300 DPI)',
    fileSize: '11.8 MB',
    deliveredDate: '2026-09-10',
    colorCalibrated: true,
  },
  {
    id: 'deliv-3',
    projectName: 'Prinsengracht Penthouse',
    orderCode: 'LSM-2026-0078',
    filename: 'Prinsengracht_Kitchen_Interior_StraightLines.jpg',
    serviceType: 'Photo Editing',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    resolution: '4500 x 3000 px (300 DPI)',
    fileSize: '12.4 MB',
    deliveredDate: '2026-09-10',
    colorCalibrated: true,
  },
  {
    id: 'deliv-4',
    projectName: 'Prinsengracht Penthouse',
    orderCode: 'LSM-2026-0078',
    filename: 'Prinsengracht_MasterBed_SunsetWarmth.jpg',
    serviceType: 'Photo Editing',
    url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
    resolution: '4500 x 3000 px (300 DPI)',
    fileSize: '13.1 MB',
    deliveredDate: '2026-09-10',
    colorCalibrated: true,
  },
];

export const DeliverablesTab: React.FC = () => {
  const [items] = useState<DeliverableItem[]>(MOCK_DELIVERABLES);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewingImage, setViewingImage] = useState<DeliverableItem | null>(null);

  const filteredItems = items.filter((it) => {
    if (selectedCategory === 'all') return true;
    return it.serviceType === selectedCategory;
  });

  const handleDownloadAll = () => {
    alert('Preparing high-resolution ZIP package for download...');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#193332]">Deliverables</h1>
          <p className="text-xs text-[#3E6665]">
            Approved high-resolution assets with vertical line correction, sky replacement, and sRGB color calibration.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-white border border-[#E2E8E7] rounded-md px-3 py-1.5 text-xs text-[#193332]">
            <Filter className="w-3.5 h-3.5 text-[#3E6665]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer text-xs"
            >
              <option value="all">All Deliverables</option>
              <option value="Photo Editing">Photo Editing</option>
              <option value="3D Exterior Render">3D Exterior Render</option>
            </select>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={handleDownloadAll}
            leftIcon={<Download className="w-4 h-4" />}
          >
            Download All (ZIP)
          </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#E2E8E7] bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              {/* Image Preview */}
              <div
                onClick={() => setViewingImage(item)}
                className="relative aspect-16/10 w-full bg-stone-900 cursor-pointer overflow-hidden group"
              >
                <img
                  src={item.url}
                  alt={item.filename}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#193332]/85 text-white text-[11px] font-semibold backdrop-blur-xs">
                  {item.serviceType}
                </div>
                <div className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#193332] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                  <Eye className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Metadata */}
              <div className="p-4 space-y-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#3E6665] block">
                    {item.projectName} &bull; {item.orderCode}
                  </span>
                  <h3 className="text-xs font-bold text-[#193332] truncate mt-0.5" title={item.filename}>
                    {item.filename}
                  </h3>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#3E6665] pt-1">
                  <span>{item.resolution}</span>
                  <span className="font-mono">{item.fileSize}</span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>QA Review Approved &bull; {item.deliveredDate}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 pt-0 flex items-center gap-2">
              <Button
                variant="outline"
                size="xs"
                className="flex-1"
                onClick={() => setViewingImage(item)}
                leftIcon={<Eye className="w-3.5 h-3.5" />}
              >
                Inspect
              </Button>
              <Button
                variant="primary"
                size="xs"
                className="flex-1"
                onClick={() => {
                  alert(`Downloading ${item.filename}...`);
                }}
                leftIcon={<Download className="w-3.5 h-3.5" />}
              >
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Neutral Gray Modal Viewer */}
      {viewingImage && (
        <ImageViewer
          isOpen={true}
          onClose={() => setViewingImage(null)}
          imageUrl={viewingImage.url}
          imageTitle={`${viewingImage.projectName} \u2014 ${viewingImage.filename}`}
        />
      )}
    </div>
  );
};
