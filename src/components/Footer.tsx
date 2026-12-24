import React from 'react';
import { Phone } from 'lucide-react';
import { StoreInfo } from '../types/store';

interface FooterProps {
  storeInfo: StoreInfo;
  onOpenAdmin: () => void;
  isAdminLoggedIn: boolean;
}

export const Footer: React.FC<FooterProps> = ({ storeInfo, onOpenAdmin, isAdminLoggedIn }) => {
  const telHref = `tel:${storeInfo.phone.replace(/[^0-9+]/g, '')}`;
  const shouldShowBizNo =
    storeInfo.showBusinessNumber && storeInfo.businessNumber.trim().length > 0;

  return (
    <footer
      id="contact"
      className="bg-[#2C2A29] text-[#E6E1DB] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[22px] font-bold tracking-tight text-white">
                {storeInfo.brandNameKo}
              </span>
              <span className="font-editorial text-[22px] tracking-[0.08em] text-[#C97A63]">
                {storeInfo.brandNameEn}
              </span>
            </div>
            <p className="text-[14px] leading-[1.7] text-[#C7C0B8] max-w-sm">
              1~7세 아이들의 매일매일을 편안하고 따뜻하게 채우는 코튼·파스텔 톤 키즈 라이프스타일 브랜드입니다.
            </p>
            {storeInfo.notice && (
              <p className="text-[13px] leading-[1.6] text-[#A9A29A] pt-1">
                {storeInfo.notice}
              </p>
            )}
          </div>

          {/* Store Details */}
          <div className="md:col-span-4 space-y-2.5 text-[13.5px]">
            <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#A9A29A] mb-3">
              쇼룸 및 사업장 안내
            </h3>
            <p>
              <span className="text-[#9E978F] mr-2">업체명</span>
              <span className="text-white">
                {storeInfo.brandNameKo}({storeInfo.brandNameEn})
              </span>
            </p>
            <p>
              <span className="text-[#9E978F] mr-2">주소</span>
              <span className="text-[#E6E1DB]">{storeInfo.address}</span>
            </p>
            {shouldShowBizNo && (
              <p>
                <span className="text-[#9E978F] mr-2">사업자등록번호</span>
                <span className="text-[#E6E1DB] tabular-nums">{storeInfo.businessNumber}</span>
              </p>
            )}
            <p>
              <span className="text-[#9E978F] mr-2">운영시간</span>
              <span className="text-[#E6E1DB]">{storeInfo.hours}</span>
            </p>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#A9A29A]">
              고객 상담 센터
            </h3>
            <a
              href={telHref}
              className="inline-flex items-center gap-2 text-[22px] font-bold tracking-tight text-white hover:text-[#C97A63] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 text-[#C97A63]" />
              {storeInfo.phone}
            </a>
            <p className="text-[13px] leading-[1.6] text-[#B7B0A8]">
              사이즈 선택, 재고 문의, 단체 주문 상담은 전화로 연결해 주시면 친절히 안내해 드립니다.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#9E978F]">
          <p>
            © {new Date().getFullYear()} {storeInfo.brandNameKo}({storeInfo.brandNameEn}). All rights reserved.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="self-start sm:self-auto text-[#B7B0A8] hover:text-white transition-colors underline underline-offset-4 decoration-white/20 cursor-pointer"
          >
            {isAdminLoggedIn ? '관리자 모드로 이동' : '관리자 로그인'}
          </button>
        </div>
      </div>
    </footer>
  );
};
