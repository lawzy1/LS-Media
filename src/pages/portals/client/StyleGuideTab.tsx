import React, { useState } from 'react';
import { ClientStyleGuide } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import {
  Palette,
  Sun,
  Maximize2,
  FileCode2,
  AlertOctagon,
  ShieldCheck,
  Edit3,
  Save,
} from 'lucide-react';

interface StyleGuideTabProps {
  styleGuide: ClientStyleGuide;
  onUpdateStyleGuide: (newGuide: Partial<ClientStyleGuide>) => void;
}

export const StyleGuideTab: React.FC<StyleGuideTabProps> = ({
  styleGuide,
  onUpdateStyleGuide,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [colorLighting, setColorLighting] = useState(styleGuide.colorLighting);
  const [windowPull, setWindowPull] = useState(styleGuide.windowPull);
  const [namingConvention, setNamingConvention] = useState(styleGuide.namingConvention);
  const [outputResolutions, setOutputResolutions] = useState(
    styleGuide.outputResolutions.join('\n')
  );
  const [forbiddenEdits, setForbiddenEdits] = useState(styleGuide.forbiddenEdits.join('\n'));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    onUpdateStyleGuide({
      colorLighting,
      windowPull,
      namingConvention,
      outputResolutions: outputResolutions
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      forbiddenEdits: forbiddenEdits
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setIsEditing(false);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8E7]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FDEEE9] text-[#E9653B] border border-[#E9653B]/30">
              Version {styleGuide.version}
            </span>
            <span className="text-xs text-[#3E6665] font-mono">
              Last updated: {styleGuide.updatedAt}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#193332] mt-1">
            Client Style Guide &amp; Aesthetic Presets
          </h1>
          <p className="text-xs text-[#3E6665]">
            Locked instructions followed by editors and 3D artists for all your property batches.
          </p>
        </div>

        {!isEditing ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
            leftIcon={<Edit3 className="w-3.5 h-3.5" />}
          >
            Edit Presets
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </Button>
        )}
      </div>

      {!isEditing ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Color & Lighting */}
          <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#193332]">
              <Sun className="w-4 h-4 text-[#E9653B]" />
              <span>Color Temperature &amp; Contrast</span>
            </div>
            <p className="text-xs text-[#3E6665] leading-relaxed bg-[#F4F7F7] p-3 rounded-lg border border-[#E2E8E7]">
              {styleGuide.colorLighting}
            </p>
          </div>

          {/* Card 2: Window Pull & View Retention */}
          <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#193332]">
              <Palette className="w-4 h-4 text-[#E9653B]" />
              <span>Window Pull &amp; Sky Replacement</span>
            </div>
            <p className="text-xs text-[#3E6665] leading-relaxed bg-[#F4F7F7] p-3 rounded-lg border border-[#E2E8E7]">
              {styleGuide.windowPull}
            </p>
          </div>

          {/* Card 3: File Naming Convention */}
          <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#193332]">
              <FileCode2 className="w-4 h-4 text-[#E9653B]" />
              <span>File Naming Protocol</span>
            </div>
            <div className="bg-[#F4F7F7] p-3 rounded-lg border border-[#E2E8E7]">
              <code className="text-xs font-mono text-[#193332]">
                {styleGuide.namingConvention}
              </code>
            </div>
          </div>

          {/* Card 4: Output Resolutions */}
          <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#193332]">
              <Maximize2 className="w-4 h-4 text-[#E9653B]" />
              <span>Output Resolutions</span>
            </div>
            <div className="bg-[#F4F7F7] p-3 rounded-lg border border-[#E2E8E7] space-y-1">
              {styleGuide.outputResolutions.map((res, i) => (
                <div key={i} className="text-xs text-[#3E6665] font-mono">
                  &bull; {res}
                </div>
              ))}
            </div>
          </div>

          {/* Card 5: Prohibited Edits */}
          <div className="md:col-span-2 p-5 rounded-xl bg-white border border-rose-200 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
              <AlertOctagon className="w-4 h-4 text-rose-600" />
              <span>Forbidden Alterations &amp; Legal Compliance</span>
            </div>
            <div className="bg-rose-50 p-3.5 rounded-lg border border-rose-200/60 space-y-1.5">
              {styleGuide.forbiddenEdits.map((item, i) => (
                <div key={i} className="text-xs text-rose-900 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Edit Form */
        <form onSubmit={handleSave} className="space-y-5 bg-white p-6 rounded-xl border border-[#E2E8E7] text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-[#193332] block">Color Temperature &amp; Contrast</label>
            <Input
              value={colorLighting}
              onChange={(e) => setColorLighting(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#193332] block">Window Pull &amp; Sky Replacement Rules</label>
            <Input
              value={windowPull}
              onChange={(e) => setWindowPull(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#193332] block">File Naming Convention</label>
            <Input
              value={namingConvention}
              onChange={(e) => setNamingConvention(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[#193332] block">Output Resolutions (One per line)</label>
            <textarea
              rows={3}
              value={outputResolutions}
              onChange={(e) => setOutputResolutions(e.target.value)}
              className="w-full p-2.5 rounded-md border border-[#E2E8E7] text-xs font-mono text-[#193332]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-rose-900 block">Forbidden Alterations (One per line)</label>
            <textarea
              rows={3}
              value={forbiddenEdits}
              onChange={(e) => setForbiddenEdits(e.target.value)}
              className="w-full p-2.5 rounded-md border border-rose-300 text-xs text-rose-900 bg-rose-50/50"
            />
          </div>

          <div className="pt-3 border-t border-[#E2E8E7] flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              leftIcon={<Save className="w-3.5 h-3.5" />}
            >
              Save Style Guide (New Version)
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
