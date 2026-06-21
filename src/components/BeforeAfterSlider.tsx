"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, handleMouseUp]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12 flex flex-col items-center">
      {/* Header Bölümü */}
      <div className="text-center mb-10 space-y-3">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Öncesi / Sonrası Menü Dönüşümü
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-base">
          Amatör, karanlık ve sönük yemek fotoğraflarını stüdyo kalitesinde profesyonel sanal market görsellerine dönüştürüyoruz.
        </p>
      </div>

      {/* Main Slider Component Wrapper */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0d1222] p-4 md:p-8 rounded-3xl border border-white/5 shadow-2xl">
        
        {/* Sol Bilgi Sütunu */}
        <div className="lg:col-span-4 space-y-6 lg:pr-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Örnek Dönüşüm</span>
            <h3 className="text-2xl font-bold text-white">Geleneksel Tavuk Döner</h3>
            <p className="text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded inline-block">
              Kategori: Döner
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex gap-3 items-start">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center text-xs font-bold">
                Ö
              </span>
              <div>
                <h4 className="font-semibold text-sm text-gray-300">Paneliz'den Önce</h4>
                <p className="text-xs text-gray-400 mt-0.5">Soluk, amatör çekimler ve sıradan sunum.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">
                S
              </span>
              <div>
                <h4 className="font-semibold text-sm text-gray-300">Paneliz'den Sonra</h4>
                <p className="text-xs text-gray-400 mt-0.5">Profesyonel, iyi ışıklı ve estetik sunum.</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-xs text-amber-400 space-y-1.5 leading-relaxed">
            <p className="font-bold flex items-center gap-1.5">
              💡 İpucu:
            </p>
            <p>Görselin üzerindeki kaydırıcıyı tutup sağa ve sola sürükleyerek Paneliz farkını gerçek zamanlı inceleyin!</p>
          </div>
        </div>

        {/* Sağ Slider Sütunu */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center">
          <div
            ref={containerRef}
            className="relative w-full aspect-[4/3] max-w-2xl rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-2xl group border border-white/5"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            
            {/* Sonrası (Gelişmiş Görsel - Arka Plan) */}
            <div className="absolute inset-0 w-full h-full">
              <img 
                src="/photos/DönerAfter.png"
                alt="Paneliz AI Sonrası"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Sonrası Etiketi */}
              <div className="absolute top-4 right-4 z-10 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md tracking-wider border border-white/10 uppercase">
                Paneliz'den Sonra ✨
              </div>
            </div>

            {/* Öncesi (Amatör Görsel - Üst Katman & Clipped) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img 
                src="/photos/DönerBefore.jpg"
                alt="Amatör Öncesi"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Öncesi Etiketi */}
              <div className="absolute top-4 left-4 z-10 bg-red-950/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md tracking-wider border border-red-500/20 uppercase">
                Paneliz'den Önce 📸
              </div>
            </div>

            {/* Ortadaki Kaydırıcı Çizgi ve Buton */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Tutamaç Çemberi */}
              <div className="absolute w-12 h-12 bg-white text-slate-800 rounded-full flex items-center justify-center shadow-2xl border-2 border-white cursor-ew-resize transition-transform duration-200 group-hover:scale-110 active:scale-95 select-none">
                <div className="flex gap-1 items-center justify-center text-slate-600 font-bold">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Erişilebilirlik ve İnce Ayar için Alt Sürgü */}
          <div className="w-full max-w-2xl mt-4 px-1 flex items-center justify-between text-xs text-gray-500">
            <span>← Amatör Çekim</span>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(sliderPosition)}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="w-32 md:w-48 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500 focus:outline-none"
              />
              <span className="font-mono bg-slate-900 border border-white/5 px-1.5 py-0.5 rounded text-[10px] text-gray-400">
                %{Math.round(sliderPosition)}
              </span>
            </div>
            <span>Paneliz farkı →</span>
          </div>
        </div>

      </div>
    </div>
  );
}