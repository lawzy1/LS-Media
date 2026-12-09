import React, { useState, useEffect } from 'react';
import { ExternalLink, AlertCircle, CheckCircle2, Shield, Globe2, BarChart2 } from 'lucide-react';

export const AdminWebsiteStatistics: React.FC = () => {
  const [dashboardUrl, setDashboardUrl] = useState<string>(() => {
    return (
      import.meta.env.VITE_CLOUDFLARE_ANALYTICS_URL ||
      localStorage.getItem('lsm_cloudflare_analytics_url') ||
      ''
    );
  });
  const [tokenPresent, setTokenPresent] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [editUrlOpen, setEditUrlOpen] = useState<boolean>(false);
  const [tempUrl, setTempUrl] = useState<string>(dashboardUrl);

  useEffect(() => {
    fetch('/api/analytics/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.configured && data.dashboardUrl) {
          setDashboardUrl((prev) => prev || data.dashboardUrl);
        }
        if (data.configured) {
          setTokenPresent(true);
        }
      })
      .catch((err) => console.warn('[Analytics Config] Fetch error:', err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSaveCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tempUrl.trim();
    setDashboardUrl(trimmed);
    localStorage.setItem('lsm_cloudflare_analytics_url', trimmed);
    setEditUrlOpen(false);
  };

  const isConfigured = Boolean(dashboardUrl && dashboardUrl.startsWith('http'));

  return (
    <div className="py-10 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white border border-[#E4DED5] rounded-[12px] p-8 sm:p-12 shadow-2xs space-y-8">
        {/* Header content strictly matching requirements */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold tracking-wider uppercase text-[#3E6665] flex items-center gap-1.5">
              <BarChart2 className="w-4 h-4" />
              Web Traffic &amp; Telemetry
            </span>

            {isConfigured ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#3E6665]/10 text-[#3E6665] border border-[#3E6665]/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
                <AlertCircle className="w-3.5 h-3.5" />
                Chưa kết nối (Tùy chọn)
              </span>
            )}
          </div>

          <h1 className="font-['Josefin_Sans',sans-serif] text-[32px] sm:text-[38px] font-semibold text-[#253331] leading-tight">
            Website Statistics
          </h1>

          <p className="text-[16px] text-[#5E6461] max-w-2xl leading-relaxed">
            View website traffic, popular pages, and visitor countries.
          </p>
        </div>

        {/* Primary Action Button */}
        <div className="pt-2">
          {isConfigured ? (
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#253331] hover:bg-[#1D2826] text-white text-[15px] font-semibold rounded-[8px] transition-colors shadow-xs cursor-pointer"
            >
              <span>View website statistics</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#E4DED5] text-[#8A908D] text-[15px] font-semibold rounded-[8px] cursor-not-allowed"
                title="Configure Cloudflare Dashboard URL to enable"
              >
                <span>View website statistics</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <div className="p-4 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] text-xs text-[#5E6461] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#253331]">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Cấu hình tùy chọn &bull; Chưa kích hoạt</span>
                </div>
                <p>
                  Tính năng Cloudflare Web Analytics là tùy chọn. Khi chưa cấu hình, toàn bộ website, danh mục dự án và các trang đều hoạt động bình thường. Bạn có thể cung cấp URL Dashboard bất kỳ lúc nào để xem lưu lượng truy cập thực tế.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTempUrl(dashboardUrl);
                      setEditUrlOpen(true);
                    }}
                    className="text-[#3E6665] hover:text-[#253331] font-semibold underline cursor-pointer text-xs"
                  >
                    Configure Cloudflare Dashboard URL &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal / Inline form to configure dashboard destination */}
        {editUrlOpen && (
          <div className="p-5 rounded-[10px] bg-[#FAF8F4] border border-[#E4DED5] space-y-4">
            <h3 className="text-sm font-semibold text-[#253331]">
              Configure Cloudflare Dashboard URL
            </h3>
            <p className="text-xs text-[#5E6461]">
              Enter the authenticated link to your Cloudflare Web Analytics property (e.g.{' '}
              <code className="text-[#253331] bg-white px-1.5 py-0.5 rounded border border-[#E4DED5]">
                https://dash.cloudflare.com/...
              </code>
              ).
            </p>
            <form onSubmit={handleSaveCustomUrl} className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                required
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                placeholder="https://dash.cloudflare.com/..."
                className="flex-1 px-3.5 py-2 bg-white border border-[#E4DED5] rounded-[6px] text-xs text-[#253331] focus:outline-hidden focus:border-[#253331]"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#253331] hover:bg-[#1D2826] text-white text-xs font-semibold rounded-[6px] cursor-pointer"
                >
                  Save URL
                </button>
                <button
                  type="button"
                  onClick={() => setEditUrlOpen(false)}
                  className="px-3 py-2 bg-white border border-[#E4DED5] hover:bg-stone-50 text-xs font-medium text-[#5E6461] rounded-[6px] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Informational specs and privacy compliance */}
        <div className="pt-6 border-t border-[#E4DED5] grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="space-y-1">
            <span className="text-[12px] font-semibold text-[#253331] flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-[#3E6665]" />
              Audience Scope
            </span>
            <p className="text-xs text-[#5E6461]">
              Configured for European markets including the Netherlands, Belgium, and Spain.
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[12px] font-semibold text-[#253331] flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#3E6665]" />
              Privacy &amp; GDPR
            </span>
            <p className="text-xs text-[#5E6461]">
              Zero cookie tracking. No visitor IP addresses recorded and customer inquiries are never transmitted.
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[12px] font-semibold text-[#253331] flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-[#3E6665]" />
              Tracked Metrics
            </span>
            <p className="text-xs text-[#5E6461]">
              Total pageviews over time, top performing pages, and country distribution.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
