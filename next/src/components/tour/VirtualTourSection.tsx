'use client';
import React from 'react';
import { useMockStore } from '../../data/mockStore';
import { VirtualTourViewer } from './VirtualTourViewer';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

export const VirtualTourSection: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleGetQuote = () => {
    navigateToContactWithContext({
      topic: 'Quote Request: 360° Renders & Virtual Tours',
      initialMessage:
        'Hello, I would like to request a quote for 360° Renders & Virtual Tours for our upcoming architectural project.',
    });
  };

  return (
    <section id="virtual-tour" className="py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E4DED5] w-full">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top-to-bottom layout strictly matching user requirements */}
        <div className="space-y-8 sm:space-y-10">
          {/* 1. Service Name & 2. Intro Title and Short Description */}
          <div className="max-w-3xl space-y-4">
            {/* Tên dịch vụ */}
            <div className="inline-flex items-center gap-2">
              <span className="text-[12.5px] font-semibold uppercase tracking-wider text-[#E9653B] bg-[#E9653B]/10 px-3.5 py-1 rounded-[6px]">
                360° Renders &amp; Virtual Tours
              </span>
            </div>

            {/* Tiêu đề */}
            <h2 className="font-['Josefin_Sans',sans-serif] text-[34px] sm:text-[44px] lg:text-[50px] font-semibold text-[#253331] tracking-[-0.025em] leading-[1.12]">
              Look around. Move through. Explore.
            </h2>

            {/* Mô tả */}
            <p className="text-[16px] sm:text-[18px] text-[#5E6461] font-normal leading-[1.65]">
              Explore a single room in 360°, or move between connected spaces in a virtual tour. Let your clients look around at their own pace and see how each space fits together.
            </p>
          </div>

          {/* 3. Khung preview lớn, cho phép khởi động tour ngay tại chỗ */}
          <div className="w-full">
            <VirtualTourViewer />
          </div>

          {/* 4. Dòng hướng dẫn sử dụng & 5. Nút Get a quote */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2">
            {/* Dòng hướng dẫn sử dụng */}
            <p className="text-[14.5px] sm:text-[15px] text-[#5E6461] font-normal italic flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#E9653B]" />
              <span>Drag to look around. Select a point to move to another view.</span>
            </p>

            {/* Nút Get a quote */}
            <div>
              <button
                type="button"
                onClick={handleGetQuote}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#E9653B] hover:bg-[#D4542B] text-white text-[15px] font-semibold rounded-[8px] transition-all cursor-pointer shadow-xs min-h-[46px] group"
              >
                <span>Get a quote</span>
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
