import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="페이지 맨 위로 이동"
      title="맨 위로"
      className={`fixed right-5 bottom-5 sm:right-7 sm:bottom-7 z-30 w-11 h-11 rounded-full bg-[#2C2A29] text-[#FAF8F5] shadow-[0_10px_24px_rgba(44,42,41,0.22)] border border-white/10 inline-flex items-center justify-center transition-all duration-200 cursor-pointer hover:bg-[#C97A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C97A63] focus-visible:ring-offset-2 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-[18px] h-[18px]" strokeWidth={2.2} />
    </button>
  );
};
