import React from 'react';
import { ArrowDownRight, Phone } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../constants/initialData';
import { StoreInfo } from '../types/store';

interface HeroSectionProps {
  storeInfo: StoreInfo;
  onExploreCatalog: () => void;
  onOpenInquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  storeInfo,
  onExploreCatalog,
  onOpenInquiry,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#EFEAE2]">
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center">
        {/* Background Editorial Photography */}
        <img
          src={EDITORIAL_IMAGES.hero}
          alt={`${storeInfo.brandNameKo} ${storeInfo.brandNameEn} 오가닉 코튼 아동복 컬렉션`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[72%_center] lg:object-center"
        />

        {/* Soft Editorial Scrim for Crisp Left Text Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/78 to-[#FAF8F5]/10 sm:from-[#FAF8F5]/94 sm:via-[#FAF8F5]/72 sm:to-transparent"
          aria-hidden="true"
        />

        {/* Bottom Subtle Fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F5] to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-xl animate-fade-slide-up">
            <p className="text-[13px] font-medium tracking-[0.04em] text-[#7E9181] mb-4">
              {storeInfo.brandNameKo} ({storeInfo.brandNameEn}) · 1~7세 키즈 라이프스타일 웨어
            </p>

            <h1 className="text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.22] tracking-[-0.025em] text-[#2C2A29] text-balance">
              아이의 하루에
              <br />
              가장 순한 결을 입힙니다
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#4E4944] max-w-md">
              피부에 먼저 닿는 오가닉 코튼과 워싱 리넨. 마음껏 뛰어놀아도 편안한 핏과 차분한 파스텔 톤으로 1세부터 7세까지의 계절을 담았습니다.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-md bg-[#2C2A29] text-[#FAF8F5] text-[14.5px] font-medium hover:bg-[#C97A63] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                상품 보기
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-white/85 backdrop-blur-sm border border-[#2C2A29]/20 text-[#2C2A29] text-[14.5px] font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#C97A63]" />
                문의·상담 안내
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
