import React, { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';

const MobileOverlay = () => {
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile && window.innerHeight > window.innerWidth) {
        setIsPortraitMobile(true);
      } else {
        setIsPortraitMobile(false);
      }
    };

    // Check initially
    checkOrientation();

    // Re-check on resize/orientationchange
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  if (!isPortraitMobile) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center overscroll-none">
      <div className="animate-spin-slow mb-6">
        <Smartphone size={48} className="text-gold opacity-80" strokeWidth={1} style={{ transform: 'rotate(90deg)' }} />
      </div>
      <h2 className="text-xl tracking-[0.2em] font-light uppercase text-white mb-4">
        Оптимизировано для Landscape
      </h2>
      <p className="text-[12px] tracking-[0.1em] text-white/60 font-light max-w-xs leading-relaxed border border-gold/20 p-4 rounded-sm">
        Пожалуйста, переверните устройство горизонтально для кинематографичного погружения в систему AETHER.
      </p>
    </div>
  );
};

export default MobileOverlay;
