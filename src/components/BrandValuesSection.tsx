import React from 'react';
import { EDITORIAL_IMAGES } from '../constants/initialData';
import { ComfortFitIcon, OrganicCottonIcon, SafeFinishIcon } from './BrandIcons';

export const BrandValuesSection: React.FC = () => {
  const values = [
    {
      index: '01',
      title: '피부에 닿는 순면·오가닉 원단',
      description:
        '무형광 순면, 이중 거즈, 바이오 워싱 리넨 등 연약한 아이 피부에 자극이 적은 천연 소재만을 엄선해 제작합니다.',
      icon: OrganicCottonIcon,
      image: EDITORIAL_IMAGES.fabricCraft,
      imageAlt: '오가닉 와플 면, 세이지 리넨, 테라코타 골지 니트 원단 스와치',
    },
    {
      index: '02',
      title: '활동성을 고려한 편안한 핏',
      description:
        '1~7세 아이들의 움직임을 고려한 넉넉한 품과 부드러운 허리 밴딩으로 어린이집 등원부터 주말 나들이까지 편안합니다.',
      icon: ComfortFitIcon,
      image: EDITORIAL_IMAGES.lookbookOuter,
      imageAlt: '크림 퀼팅 조끼와 오트밀 니트 가디건, 니트 비니 스타일링',
    },
    {
      index: '03',
      title: '꼼꼼한 검수와 안전한 마감',
      description:
        '거친 시접을 감싼 부드러운 봉제선, 천연 우드·자개 단추 마감, 출고 전 2단계 손검수로 안심하고 입히실 수 있습니다.',
      icon: SafeFinishIcon,
      image: EDITORIAL_IMAGES.lookbookRomper,
      imageAlt: '더스티 로즈 깅엄 체크 원피스와 세이지 리넨 멜빵 롬퍼',
    },
  ];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <p className="text-[12.5px] font-medium text-[#7E9181] tracking-[0.04em] mb-2">
            윔지의 기준
          </p>
          <h2 className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#2C2A29] text-balance">
            부모의 마음으로 고른 세 가지 약속
          </h2>
        </div>
        <p className="text-[14.5px] leading-[1.65] text-[#6E6A66] max-w-md">
          자주 세탁해도 오래도록 형태를 잃지 않는 탄탄한 소재와 담백한 디자인으로 매일 손이 가는 옷을 만듭니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {values.map(({ index, title, description, icon: Icon, image, imageAlt }) => (
          <article
            key={index}
            className="flex flex-col bg-white border border-[#2C2A29]/8 rounded-lg overflow-hidden transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(44,42,41,0.06)]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F2ECE4]">
              <img
                src={image}
                alt={imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-4">
                <div className="text-[#C97A63]">
                  <Icon className="w-8 h-8" />
                </div>
                <span className="text-[12px] font-medium text-[#8E8984] tabular-nums">
                  {index}
                </span>
              </div>
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#2C2A29] mb-2.5">
                {title}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5E5955]">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
