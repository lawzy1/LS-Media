'use client';
import React, { useState, useEffect } from 'react';
import { useMockStore } from '../../data/mockStore';
import {
  SERVICE_PRICING_CONFIGS,
  SUGGESTED_BUNDLES,
  SuggestedBundle,
  DetailedServicePricing,
} from '../../data/pricingConfig';
import { ConfiguredPackage, ConfiguredPackageItem } from '../../types';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Alert } from '../../components/ui/Alert';
import {
  Check,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  ArrowRight,
  BookmarkCheck,
  HelpCircle,
  Sliders,
  Layers,
  FileSpreadsheet,
  RotateCcw,
} from 'lucide-react';

export const PackageConfigurator: React.FC = () => {
  const {
    services,
    configuredPackage,
    saveConfiguredPackage,
    navigateToContactWithContext,
    setCurrentRoute,
  } = useMockStore();

  // Danh sách các mục được cấu hình
  const [items, setItems] = useState<ConfiguredPackageItem[]>(() => {
    if (configuredPackage && configuredPackage.items.length > 0) {
      return configuredPackage.items;
    }
    // Mặc định nạp gói Listing Suite
    const defaultBundle = SUGGESTED_BUNDLES[0];
    return defaultBundle.items.map((it) => ({
      serviceId: it.serviceId,
      quantity: it.defaultQuantity,
      selectedAddonIds: it.addonIds || [],
    }));
  });

  const [activeBundleId, setActiveBundleId] = useState<string | null>(() => {
    return configuredPackage?.bundleId || SUGGESTED_BUNDLES[0].id;
  });

  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Chế độ kiểm thử phép tính (Benchmark Test Mode) - có nhãn cảnh báo rõ ràng
  const [showBenchmarkCalc, setShowBenchmarkCalc] = useState<boolean>(false);

  const handleApplyBundle = (bundle: SuggestedBundle) => {
    setActiveBundleId(bundle.id);
    const newItems: ConfiguredPackageItem[] = bundle.items.map((it) => ({
      serviceId: it.serviceId,
      quantity: it.defaultQuantity,
      selectedAddonIds: it.addonIds || [],
    }));
    setItems(newItems);
  };

  const handleUpdateQuantity = (serviceId: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.serviceId === serviceId) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
    setActiveBundleId(null); // Đã tùy biến, không còn là bundle nguyên gốc
  };

  const handleToggleAddon = (serviceId: string, addonId: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.serviceId === serviceId) {
          const exists = item.selectedAddonIds.includes(addonId);
          const nextAddons = exists
            ? item.selectedAddonIds.filter((id) => id !== addonId)
            : [...item.selectedAddonIds, addonId];
          return { ...item, selectedAddonIds: nextAddons };
        }
        return item;
      })
    );
    setActiveBundleId(null);
  };

  const handleRemoveItem = (serviceId: string) => {
    setItems((prev) => prev.filter((it) => it.serviceId !== serviceId));
    setActiveBundleId(null);
  };

  const handleAddService = (serviceId: string) => {
    if (items.some((it) => it.serviceId === serviceId)) return;
    const cfg = SERVICE_PRICING_CONFIGS[serviceId];
    setItems((prev) => [
      ...prev,
      {
        serviceId,
        quantity: 1,
        selectedAddonIds: [],
      },
    ]);
    setActiveBundleId(null);
  };

  // Lưu lựa chọn vào store / localStorage
  const handleSaveSelection = () => {
    const pkg: ConfiguredPackage = {
      bundleId: activeBundleId || undefined,
      bundleName: activeBundleId
        ? SUGGESTED_BUNDLES.find((b) => b.id === activeBundleId)?.name
        : 'Tổ hợp dịch vụ tự chọn',
      items,
      savedAt: new Date().toISOString(),
    };
    saveConfiguredPackage(pkg);
    setSaveNotice('Đã lưu cấu hình gói thành công. Khi bạn chuyển trang hoặc đăng nhập cổng khách hàng, cấu hình này sẽ được giữ nguyên.');
    setTimeout(() => setSaveNotice(null), 4000);
  };

  // Gửi yêu cầu báo giá sang trang Contact
  const handleProceedToQuote = () => {
    // Lưu trước khi điều hướng
    handleSaveSelection();

    const summaryLines = items.map((it) => {
      const cfg = SERVICE_PRICING_CONFIGS[it.serviceId];
      const addonNames = it.selectedAddonIds
        .map((aid) => cfg?.addons.find((a) => a.id === aid)?.name)
        .filter(Boolean);
      const addonStr = addonNames.length > 0 ? ` (+ Tùy chọn: ${addonNames.join(', ')})` : '';
      return `- ${cfg?.serviceName || it.serviceId}: ${it.quantity} ${cfg?.unit || 'đơn vị'}${addonStr}`;
    });

    const initialMsg = `Tôi muốn nhận báo giá chính thức cho tổ hợp dịch vụ đã cấu hình:\n${summaryLines.join('\n')}\n\nYêu cầu tiến độ và điều kiện bàn giao theo cam kết tiêu chuẩn.`;

    navigateToContactWithContext({
      topic: activeBundleId
        ? `Báo giá gói: ${SUGGESTED_BUNDLES.find((b) => b.id === activeBundleId)?.name}`
        : 'Báo giá tổ hợp dịch vụ tùy chọn',
      initialMessage: initialMsg,
    });
  };

  // Tính toán kiểm thử nội bộ nếu người dùng bật
  const calculateBenchmarkTotal = () => {
    let total = 0;
    items.forEach((item) => {
      const cfg = SERVICE_PRICING_CONFIGS[item.serviceId];
      if (cfg?.benchmarkUnitPrice) {
        total += cfg.benchmarkUnitPrice * item.quantity;
      }
      item.selectedAddonIds.forEach((aid) => {
        const addon = cfg?.addons.find((a) => a.id === aid);
        if (addon?.benchmarkPrice) {
          total += addon.benchmarkPrice;
        }
      });
    });
    return total;
  };

  // Danh sách các dịch vụ chưa được thêm vào cấu hình
  const unselectedServices = services.filter(
    (s) => s.isEnabled && !items.some((it) => it.serviceId === s.id)
  );

  return (
    <div className="space-y-10 font-sans">
      {/* 1. KHỐI GỢI Ý CÁC BỘ TỔ HỢP DỊCH VỤ */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs uppercase font-semibold tracking-wider text-[#8E7040]">
              Gợi ý cấu hình
            </span>
            <h3 className="text-xl font-serif font-bold text-[#0B0D0F]">
              Chọn tổ hợp dịch vụ mẫu hoặc tự tùy biến
            </h3>
          </div>
          <span className="text-xs text-stone-500 font-mono">
            * Không tự tạo giảm giá khi chưa có quy tắc kinh doanh
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SUGGESTED_BUNDLES.map((bundle) => {
            const isSelected = activeBundleId === bundle.id;
            return (
              <div
                key={bundle.id}
                onClick={() => handleApplyBundle(bundle)}
                className={`p-5 rounded-[8px] border transition-all cursor-pointer flex flex-col justify-between space-y-4 shadow-2xs ${
                  isSelected
                    ? 'bg-[#FAF9F6] border-[#0B0D0F] ring-1 ring-[#0B0D0F]'
                    : 'bg-white border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#8E7040] bg-[#F4F1EA] px-2 py-0.5 rounded border border-[#C6A66A]/30">
                      {bundle.badge}
                    </span>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#0B0D0F] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#0B0D0F]">
                    {bundle.name}
                  </h4>
                  <p className="text-xs text-stone-600 line-clamp-2 font-light leading-relaxed">
                    {bundle.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500">
                  <span className="font-medium text-stone-700 block mb-1">Gồm các mục:</span>
                  <ul className="space-y-1">
                    {bundle.items.map((it, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#C6A66A]" />
                        <span>
                          {it.defaultQuantity} {it.unit} {it.serviceName}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. KHU VỰC ĐIỀU CHỈNH CHI TIẾT CÁC HẠNG MỤC */}
      <div className="bg-white rounded-[8px] border border-stone-200 p-6 sm:p-8 space-y-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#0B0D0F]">
              Chi tiết các hạng mục trong gói đã chọn
            </h3>
            <p className="text-xs text-stone-500 font-light">
              Tùy chỉnh số lượng thành phẩm và bật/tắt các tùy chọn bổ sung theo nhu cầu của dự án.
            </p>
          </div>

          {items.length > 0 && (
            <button
              onClick={() => setItems([])}
              className="text-xs text-stone-500 hover:text-red-700 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Xóa toàn bộ</span>
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <p className="text-xs sm:text-sm text-stone-500">
              Chưa có dịch vụ nào trong gói. Vui lòng chọn một tổ hợp gợi ý phía trên hoặc thêm dịch vụ bên dưới.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleApplyBundle(SUGGESTED_BUNDLES[0])}
            >
              Nạp tổ hợp mẫu Listing Suite
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => {
              const pricing = SERVICE_PRICING_CONFIGS[item.serviceId];
              if (!pricing) return null;

              return (
                <div
                  key={item.serviceId}
                  className="p-4 sm:p-5 rounded-[6px] bg-[#FAF9F6] border border-stone-200/80 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-serif font-bold text-[#0B0D0F]">
                          {pricing.serviceName}
                        </span>
                        <span className="text-[10px] font-mono text-stone-500 bg-white px-2 py-0.5 rounded border border-stone-200">
                          {pricing.category}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 font-light">
                        Đơn vị: <strong className="font-medium text-stone-800">{pricing.unit}</strong> • Thời gian: {pricing.turnaroundEstimate}
                      </p>
                    </div>

                    {/* Bộ điều khiển số lượng */}
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <div className="flex items-center border border-stone-300 rounded bg-white">
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(item.serviceId, -1)}
                          className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer disabled:opacity-40"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-stone-900 min-w-9 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(item.serviceId, 1)}
                          className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.serviceId)}
                        className="p-1.5 text-stone-400 hover:text-red-700 transition-colors cursor-pointer"
                        title="Xóa khỏi gói"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tùy chọn thêm (Addons) */}
                  {pricing.addons.length > 0 && (
                    <div className="pt-3 border-t border-stone-200/60 space-y-2">
                      <span className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider block">
                        Tùy chọn bổ sung:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {pricing.addons.map((addon) => {
                          const isChecked = item.selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => handleToggleAddon(item.serviceId, addon.id)}
                              className={`px-3 py-1.5 rounded-[4px] text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                                isChecked
                                  ? 'bg-[#0B0D0F] text-[#FAF9F6] font-medium'
                                  : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                              }`}
                            >
                              {isChecked && <Check className="w-3 h-3 text-[#E8D5A8]" />}
                              <span>{addon.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Thêm dịch vụ khác */}
        {unselectedServices.length > 0 && (
          <div className="pt-2">
            <span className="text-xs font-semibold text-stone-700 block mb-2">
              Thêm dịch vụ khác vào gói:
            </span>
            <div className="flex flex-wrap gap-2">
              {unselectedServices.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => handleAddService(srv.id)}
                  className="px-3 py-1.5 rounded-[4px] bg-white border border-stone-200 hover:border-[#0B0D0F] text-xs text-stone-700 flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-3 h-3 text-[#8E7040]" />
                  <span>{srv.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. TỔNG KẾT, NGUYÊN TẮC GIÁ & HÀNH ĐỘNG */}
      <div className="bg-[#0B0D0F] text-[#FAF9F6] rounded-[8px] p-6 sm:p-8 border border-stone-800 shadow-md space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-800">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E8D5A8]">
              Trạng thái dự toán
            </span>
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Tạm tính cho các mục đã xác định; còn mục cần báo giá
            </h4>
            <p className="text-xs text-stone-400 font-light leading-relaxed">
              Theo quy chuẩn minh bạch của LS Media, các hạng mục chưa có đơn giá cố định sẽ được phòng điều phối kiểm tra tư liệu và gửi dự toán chi tiết, tuyệt đối không quy đổi mục chưa biết thành 0 euro.
            </p>
          </div>

          <div className="bg-[#14171A] p-5 rounded-[6px] border border-stone-800 space-y-2 shrink-0 md:text-right">
            <span className="text-xs text-stone-400 block font-mono">Tổng số hạng mục:</span>
            <div className="text-2xl font-serif font-bold text-[#E8D5A8]">
              {items.length} dịch vụ ({items.reduce((acc, it) => acc + it.quantity, 0)} thành phẩm)
            </div>
            <span className="text-[11px] text-amber-300 block">
              Cần gửi dự toán chính thức
            </span>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="champagne"
              size="lg"
              onClick={handleProceedToQuote}
              disabled={items.length === 0}
              rightIcon={<ArrowRight className="w-4 h-4 text-[#0B0D0F]" />}
            >
              Gửi yêu cầu báo giá theo gói
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-stone-700 hover:bg-stone-800"
              onClick={handleSaveSelection}
              disabled={items.length === 0}
              leftIcon={<BookmarkCheck className="w-4 h-4 text-[#E8D5A8]" />}
            >
              Lưu lựa chọn
            </Button>
          </div>

          {/* Công tắc kiểm thử phép tính (Benchmark Calculator) */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setShowBenchmarkCalc(!showBenchmarkCalc)}
              className="text-xs text-stone-400 hover:text-stone-200 underline cursor-pointer"
            >
              {showBenchmarkCalc ? 'Ẩn chế độ kiểm thử' : 'Kiểm tra phép tính [Dữ liệu kiểm thử]'}
            </button>
          </div>
        </div>

        {/* Thông báo lưu thành công */}
        {saveNotice && (
          <Alert
            type="success"
            title="Đã lưu cấu hình"
          >
            {saveNotice}
          </Alert>
        )}

        {/* Khối kiểm thử tính toán nội bộ (khi người dùng mở) */}
        {showBenchmarkCalc && (
          <div className="p-4 rounded-[6px] bg-amber-950/40 border border-amber-800/80 text-amber-200 space-y-2 text-xs">
            <div className="flex items-center justify-between font-semibold">
              <span>Chế độ kiểm thử phép tính (Internal Benchmark Mode):</span>
              <span className="font-mono text-amber-100 text-sm">
                Ước tính thử nghiệm: ~{calculateBenchmarkTotal().toLocaleString()} €
              </span>
            </div>
            <p className="text-[11px] text-amber-300/80 leading-relaxed">
              * Lưu ý bắt buộc: <strong>Giá minh họa, không phải báo giá LS Media</strong>. Dữ liệu này chỉ phục vụ việc kiểm tra thuật toán cộng gộp và không bao giờ được đưa vào brochure công khai.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
