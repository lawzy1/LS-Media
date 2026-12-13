'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState, useEffect } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Eye,
  Check,
  Sparkles,
  Link as LinkIcon,
  HelpCircle,
  Layers,
  ArrowRight,
} from 'lucide-react';
import {
  APPROVED_INTERIOR_STYLES,
  ROOM_TYPES,
  InteriorStyleOption,
  OrderItem,
  OrderItemRoomConfig,
} from '../../config/orderConfig';
import { StylePreviewModal } from './StylePreviewModal';

interface StandardInteriorConfiguratorProps {
  onAddToCart: (itemData: Omit<OrderItem, 'id' | 'itemSubtotal'>) => void;
  initialItem?: OrderItem | null;
  onCancelEdit?: () => void;
}

interface RoomDraft {
  id: string;
  roomType: string;
  customName: string;
  styleId: string;
  viewsCount: number;
  notes: string;
}

export const StandardInteriorConfigurator: React.FC<StandardInteriorConfiguratorProps> = ({
  onAddToCart,
  initialItem,
  onCancelEdit,
}) => {
  const { tr } = useLanguage();
  // Global or per-room style mode
  const [styleMode, setStyleMode] = useState<'uniform' | 'per_room'>('uniform');
  const [globalStyleId, setGlobalStyleId] = useState<string>('modern');

  // Rooms list
  const [rooms, setRooms] = useState<RoomDraft[]>([
    {
      id: 'room-1',
      roomType: 'Living Room',
      customName: '',
      styleId: 'modern',
      viewsCount: 2,
      notes: '',
    },
  ]);

  // Overall project references
  const [cloudLink, setCloudLink] = useState('');
  const [projectNotes, setProjectNotes] = useState('');

  // Modal inspection
  const [previewStyle, setPreviewStyle] = useState<InteriorStyleOption | null>(null);

  // Load from initial item if editing
  useEffect(() => {
    if (initialItem && initialItem.productId === '3d-interior-render') {
      const specs = initialItem.specifications;
      if (specs.rooms && specs.rooms.length > 0) {
        setRooms(
          specs.rooms.map((r, idx) => ({
            id: `room-${idx + 1}`,
            roomType: r.roomType || 'Living Room',
            customName: r.customRoomName || '',
            styleId: r.styleId || 'modern',
            viewsCount: r.viewsCount || 1,
            notes: r.notes || '',
          }))
        );
      }
      if (specs.interiorStyleId) {
        setGlobalStyleId(specs.interiorStyleId);
      }
      if (specs.cloudFileLink) setCloudLink(specs.cloudFileLink);
      if (specs.generalNotes) setProjectNotes(specs.generalNotes);
    }
  }, [initialItem]);

  // Calculation
  const totalViews = rooms.reduce((acc, r) => acc + (r.viewsCount || 1), 0);
  const unitPrice = 44.95;
  const calculatedTotal = Math.round(totalViews * unitPrice * 100) / 100;

  const handleAddRoom = () => {
    const nextNum = rooms.length + 1;
    const defaultType = ROOM_TYPES[Math.min(nextNum - 1, ROOM_TYPES.length - 1)];
    setRooms((prev) => [
      ...prev,
      {
        id: `room-${Date.now()}`,
        roomType: defaultType,
        customName: '',
        styleId: styleMode === 'uniform' ? globalStyleId : 'modern',
        viewsCount: 1,
        notes: '',
      },
    ]);
  };

  const handleRemoveRoom = (id: string) => {
    if (rooms.length <= 1) return;
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const handleUpdateRoom = (id: string, updates: Partial<RoomDraft>) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  const handleGlobalStyleChange = (styleId: string) => {
    setGlobalStyleId(styleId);
    if (styleMode === 'uniform') {
      setRooms((prev) => prev.map((r) => ({ ...r, styleId })));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedStyleObj =
      APPROVED_INTERIOR_STYLES.find((s) => s.id === globalStyleId) ||
      APPROVED_INTERIOR_STYLES[0];

    const configuredRooms: OrderItemRoomConfig[] = rooms.map((r) => {
      const roomStyle =
        APPROVED_INTERIOR_STYLES.find(
          (s) => s.id === (styleMode === 'uniform' ? globalStyleId : r.styleId)
        ) || selectedStyleObj;

      return {
        roomType: r.roomType === 'Other Space' && r.customName ? r.customName : r.roomType,
        customRoomName: r.customName,
        styleId: roomStyle.id,
        styleName: roomStyle.name,
        styleImage: roomStyle.image,
        viewsCount: r.viewsCount,
        notes: r.notes,
      };
    });

    // Room summary title
    const roomSummary = configuredRooms
      .map((r) => `${r.roomType} (${r.viewsCount} visual${r.viewsCount > 1 ? 's' : ''})`)
      .join(', ');

    const itemData: Omit<OrderItem, 'id' | 'itemSubtotal'> = {
      productId: '3d-interior-render',
      productName: `3D Interior Render — ${rooms.length > 1 ? `${rooms.length} Rooms` : rooms[0].roomType}`,
      category: 'interior',
      quantity: totalViews,
      basePrice: unitPrice,
      unit: '/ image',
      formattedPrice: `€${unitPrice} / image`,
      thumbnail: selectedStyleObj.image,
      isRenderEligibleForRush: true,
      specifications: {
        roomType: roomSummary,
        interiorStyleId: globalStyleId,
        interiorStyleName:
          styleMode === 'uniform'
            ? selectedStyleObj.name
            : 'Custom Styles Per Room',
        rooms: configuredRooms,
        cloudFileLink: cloudLink,
        generalNotes: projectNotes,
      },
    };

    onAddToCart(itemData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 font-sans">
      {/* Product Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md bg-[#253331] text-white">
                <Tr>Interior Visualization</Tr>
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-md">
                <Tr>Official Rate: €44.95 / image</Tr>
              </span>
            </div>
            <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
              <Tr>3D Interior Render</Tr>
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
              <Tr>Photorealistic interior imagery created from your 2D plans or site photos with realistic natural daylight and curated Scandinavian, Modern, Mediterranean, Rustic, or Industrial styling.</Tr>
            </p>
          </div>

          <div className="sm:text-right shrink-0 bg-white sm:bg-transparent p-3 sm:p-0 rounded-xl border sm:border-0 border-stone-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E6461]">
              <Tr>Configured Subtotal</Tr>
            </div>
            <div className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#D96D47]">
              €{calculatedTotal.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-500 font-medium">
              <Pl n={totalViews} one="view" many="views" /> <Tr>&bull; €44.95 each</Tr>
            </div>
          </div>
        </div>
      </div>

      {/* Style Selection Mode (Uniform vs Per-Room) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-stone-200">
          <div>
            <label className="text-sm font-bold text-[#253331] uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D96D47]" />
              <span><Tr>1. Choose Interior Style Direction</Tr></span>
            </label>
            <p className="text-xs text-stone-500 mt-0.5">
              <Tr>Select one approved style for all rooms or customize per individual room.</Tr>
            </p>
          </div>

          <div className="inline-flex p-1 bg-stone-100 rounded-xl border border-stone-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setStyleMode('uniform')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                styleMode === 'uniform'
                  ? 'bg-white text-[#253331] shadow-xs font-bold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Tr>One Style for All Rooms</Tr>
            </button>
            <button
              type="button"
              onClick={() => setStyleMode('per_room')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                styleMode === 'per_room'
                  ? 'bg-white text-[#253331] shadow-xs font-bold'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Tr>Different Style Per Room</Tr>
            </button>
          </div>
        </div>

        {/* Style Thumbnails Grid (When uniform style is selected) */}
        {styleMode === 'uniform' && (
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 pt-1">
            {APPROVED_INTERIOR_STYLES.map((style, i) => {
              const isSelected = globalStyleId === style.id;
              return (
                <div
                  key={style.id}
                  onClick={() => handleGlobalStyleChange(style.id)}
                  className={`sm:col-span-2 ${i === 3 ? 'sm:col-start-2' : ''} group relative rounded-xl border overflow-hidden transition-all cursor-pointer flex flex-col ${
                    isSelected
                      ? 'border-[#D96D47] ring-2 ring-[#D96D47]/20 shadow-md bg-[#FAF8F5]'
                      : 'border-stone-200 hover:border-stone-400 bg-white hover:shadow-xs'
                  }`}
                >
                  {/* Thumbnail Image */}
                  <div className="relative aspect-4/3 w-full bg-stone-100 overflow-hidden">
                    <img loading="lazy" decoding="async"
                      src={style.image}
                      alt={tr(style.name as string)}
                      onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                      className="w-full h-full object-cover text-transparent transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Preview Zoom Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewStyle(style);
                      }}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/85 hover:bg-white text-stone-700 shadow-sm transition-all"
                      title={tr("Inspect full style preview")}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {isSelected && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#D96D47] text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <Tr>Selected</Tr>
                      </span>
                    )}
                  </div>

                  {/* Label & Details */}
                  <div className="p-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[15px]! font-semibold text-[#253331] leading-tight">
                        <Tr>{style.name}</Tr>
                      </h4>
                      <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                        <Tr>{style.tagline}</Tr>
                      </p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-stone-400 font-medium">
                      <Tr>{style.turnaround}</Tr>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <hr className="border-stone-200" />
      {/* 2. Room Configuration & Multi-Room Support */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-stone-200">
          <div>
            <label className="text-sm font-bold text-[#253331] uppercase tracking-wider">
              <Tr>2. Rooms & Views In Your Project</Tr>
            </label>
            <p className="text-xs text-stone-500 mt-0.5">
              <Tr>Add every room you need rendered. Each view angle is billed at €44.95.</Tr>
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddRoom}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#253331] hover:bg-[#1A2421] text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span><Tr>Add Another Room</Tr></span>
          </button>
        </div>

        {/* Rooms Cards */}
        <div className="space-y-3">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              className="p-4 sm:p-5 rounded-xl border border-stone-200 bg-white hover:border-stone-300 transition-all shadow-2xs space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#F2EDE5] text-[#253331] text-xs font-bold flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  
                  {/* Room Type Selector */}
                  <select
                    value={room.roomType}
                    onChange={(e) => handleUpdateRoom(room.id, { roomType: e.target.value })}
                    className="text-sm font-bold text-[#253331] bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#D96D47] cursor-pointer"
                  >
                    {ROOM_TYPES.map((t) => (
                      <option key={t} value={t}>
                        <Tr>{t}</Tr>
                      </option>
                    ))}
                  </select>

                  {room.roomType === 'Other Space' && (
                    <input
                      type="text"
                      placeholder={tr("Specify room name...")}
                      value={room.customName}
                      onChange={(e) => handleUpdateRoom(room.id, { customName: e.target.value })}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#D96D47] w-40"
                    />
                  )}
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  {/* Views Stepper */}
                  <div className="flex items-center gap-2 bg-[#F8F7F4] border border-stone-200 rounded-xl px-2 py-1">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mr-1">
                      <Tr>Views:</Tr>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateRoom(room.id, {
                          viewsCount: Math.max(1, room.viewsCount - 1),
                        })
                      }
                      className="w-6 h-6 rounded-md bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-[#253331]">
                      {room.viewsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateRoom(room.id, {
                          viewsCount: room.viewsCount + 1,
                        })
                      }
                      className="w-6 h-6 rounded-md bg-white border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Room Subtotal */}
                  <span className="text-xs font-bold text-[#D96D47] min-w-16 text-right">
                    €{(room.viewsCount * unitPrice).toFixed(2)}
                  </span>

                  {/* Delete button (only if > 1 room) */}
                  {rooms.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveRoom(room.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                      title={tr("Remove this room")}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Individual style selector if in per_room mode */}
              {styleMode === 'per_room' && (
                <div className="pt-2 border-t border-stone-100 flex items-center gap-2 overflow-x-auto pb-1">
                  <span className="text-[11px] font-bold text-[#5E6461] uppercase shrink-0">
                    <Tr>Room Style:</Tr>
                  </span>
                  <div className="flex items-center gap-2">
                    {APPROVED_INTERIOR_STYLES.map((st) => {
                      const isStyleSelected = room.styleId === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => handleUpdateRoom(room.id, { styleId: st.id })}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                            isStyleSelected
                              ? 'border-[#D96D47] bg-[#D96D47]/10 text-[#D96D47] font-bold'
                              : 'border-stone-200 text-stone-600 hover:border-stone-300'
                          }`}
                        >
                          <img loading="lazy" decoding="async"
                            src={st.image}
                            alt={tr(st.name as string)}
                            className="w-4 h-4 rounded-sm object-cover"
                          />
                          <span><Tr>{st.name}</Tr></span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Specific Room Notes */}
              <div>
                <input
                  type="text"
                  placeholder={tr("Optional room notes (e.g. emphasize kitchen island, show open French doors, camera facing sunset)...")}
                  value={room.notes}
                  onChange={(e) => handleUpdateRoom(room.id, { notes: e.target.value })}
                  className="w-full text-xs px-3 py-1.5 rounded-lg border border-stone-200 bg-[#FAF8F5] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#D96D47] text-stone-700"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-stone-200" />
      {/* 3. Reference Files & Drawings */}
      <div className="space-y-3 p-5 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF]">
        <label className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
          <LinkIcon className="w-3.5 h-3.5 text-[#D96D47]" />
          <span><Tr>3. Floor Plan / Reference Links & Project Notes</Tr></span>
        </label>
        <p className="text-xs text-stone-500">
          <Tr>Share your CAD drawing, PDF blueprint, sketches, or photos via Google Drive, Dropbox, or WeTransfer.</Tr>
        </p>

        <div className="space-y-2">
          <input
            type="url"
            placeholder={tr("Paste file share link (Google Drive, WeTransfer, Dropbox, etc.)...")}
            value={cloudLink}
            onChange={(e) => setCloudLink(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
          />

          <textarea
            rows={2}
            placeholder={tr("Additional requirements (e.g. keep existing flooring, match wood tones from ref link)...")}
            value={projectNotes}
            onChange={(e) => setProjectNotes(e.target.value)}
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
          />
        </div>
      </div>

      {/* Action / Add to Order Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        {onCancelEdit ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
          >
            <Tr>Cancel Edit</Tr>
          </button>
        ) : (
          <div className="text-xs text-stone-500">
            <Tr>* 2 free revision rounds included &bull; Turnaround 2–3 business days</Tr>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
        >
          <span>
            <Tr>{initialItem ? 'Update Configured Visuals' : 'Add 3D Interior Render to Project'}</Tr>
          </span>
          <span className="font-['Josefin_Sans',sans-serif] text-base pl-1 border-l border-white/20">
            €{calculatedTotal.toFixed(2)}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Style Preview Modal */}
      <StylePreviewModal
        style={previewStyle}
        isOpen={Boolean(previewStyle)}
        onClose={() => setPreviewStyle(null)}
        onSelect={(styleId) => handleGlobalStyleChange(styleId)}
        isSelected={previewStyle?.id === globalStyleId}
      />
    </form>
  );
};
