"use client";

import React, { useState } from "react";
import Image from "next/image";
import BeforeAfterSlider from "../src/components/BeforeAfterSlider";

export default function Home() {
  // Modal ve Form State Yönetimleri
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    fullName: "",
    businessType: "",
    location: "",
    menuItemCount: "",
    referencePhotoCount: "",
    platforms: [] as string[]
  });

  // Checkbox platform seçim takibi
  const handlePlatformChange = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Normal şartlarda burada verileri backend'e veya bir API'ye push edebilirsin.
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsOpen(false);
    setIsSubmitted(false);
    setFormData({
      businessName: "",
      fullName: "",
      businessType: "",
      location: "",
      menuItemCount: "",
      referencePhotoCount: "",
      platforms: []
    });
  };

  return (
    <div className="min-h-screen bg-[#090B11] text-slate-100 font-sans transition-colors duration-300 relative overflow-hidden">
      
      {/* Arka Plan Paneliz Kırmızısı Işık Süzmesi */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-gradient-to-b from-red-600/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#090B11]/80 backdrop-blur-md border-b border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="/photos/Paneliz.jpg" 
              alt="Paneliz Logo" 
              className="w-18 h-18 rounded-xl object-cover border border-white/10 shadow-lg shadow-red-600/5 hover:scale-105 transition-transform cursor-pointer"
            />
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-400">
            <a href="#features" className="hover:text-red-500 transition-colors">Özellikler</a>
            <a href="#how-it-works" className="hover:text-red-500 transition-colors">Nasıl Çalışır?</a>
            <a href="#showcase" className="hover:text-red-500 transition-colors">Canlı Panel</a>
            <a href="#pricing" className="hover:text-red-500 transition-colors">Fiyatlandırma</a>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsOpen(true)}
              className="px-6 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-slate-100 text-sm font-bold transition-all shadow-md scale-100 hover:scale-[1.02] active:scale-[0.98]"
            >
              Hemen Dene
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-6 text-center px-4 max-w-5xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.12] text-white">
          Sanal Marketlerde{" "}
          <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
            Paneliz
          </span>{" "}
          ile Fark Yaratın
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Yemeksepeti, Getir, Trendyol ve Migros gibi platformlarda ürün görsellerinizin kalitesini artırarak daha fazla müşteri çekin.
        </p>

        {/* Ana Butonlar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-center items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => setIsOpen(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold transition-all shadow-lg shadow-red-600/20 scale-100 hover:scale-[1.02]"
          >
            Menünüzü Dönüştürün
          </button>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-bold transition-all"
          >
            Nasıl Çalışır?
          </a>
        </div>
      </section>

      {/* AMBANS KESİNTİSİZ AKAN PLATFORM BANDI */}
      <div className="w-full py-10 overflow-hidden relative z-10">
        <p className="text-center text-xs font-semibold text-gray-500 tracking-widest uppercase mb-6">
          Entegre Çalıştığımız Sanal Market Platformları
        </p>
        
        <div className="flex relative w-full overflow-hidden">
          <div 
            className="flex gap-16 items-center whitespace-nowrap animate-[marqueeLoop_25s_linear_infinite]"
            style={{
              display: 'flex',
              width: 'max-content',
              animation: 'marqueeLoop 25s linear infinite'
            }}
          >
            <style>{`
              @keyframes marqueeLoop {
                0% { transform: translateX(0); }
                100% { transform: translateX(-33.33%); }
              }
            `}</style>

            {/* 1. Set */}
            <div className="flex items-center gap-16 shrink-0">
              <img src="/photos/yemeksepeti.png" alt="Yemeksepeti" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/getiryemek.png" alt="Getir" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/trendyolyemek.jpg" alt="Trendyol Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/migrosyemek.png" alt="Migros Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
            </div>

            {/* 2. Set */}
            <div className="flex items-center gap-16 shrink-0">
              <img src="/photos/yemeksepeti.png" alt="Yemeksepeti" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/getiryemek.png" alt="Getir" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/trendyolyemek.jpg" alt="Trendyol Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/migrosyemek.png" alt="Migros Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
            </div>

            {/* 3. Set */}
            <div className="flex items-center gap-16 shrink-0">
              <img src="/photos/yemeksepeti.png" alt="Yemeksepeti" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/getiryemek.png" alt="Getir" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/trendyolyemek.jpg" alt="Trendyol Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/migrosyemek.png" alt="Migros Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
            </div>

            {/* 4. Set */}
            <div className="flex items-center gap-16 shrink-0 pr-16">
              <img src="/photos/yemeksepeti.png" alt="Yemeksepeti" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/getiryemek.png" alt="Getir" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/trendyolyemek.jpg" alt="Trendyol Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
              <img src="/photos/migrosyemek.png" alt="Migros Yemek" className="h-10 w-auto object-contain brightness-95 opacity-50 hover:opacity-100 transition-all duration-300 grayscale invert" />
            </div>
          </div>
        </div>

        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#090B11] to-transparent pointer-events-none z-20" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090B11] to-transparent pointer-events-none z-20" />
      </div>

      {/* Before/After Showcase Slider Section */}
      <section id="showcase" className="py-16 bg-[#0D1017] border-y border-white/5">
        <BeforeAfterSlider />
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Kolay ve Hızlı</span>
          <h2 className="text-3xl font-extrabold text-white">
            Sadece 3 Adımda Profesyonel Menü Görselleri Oluşturun
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            Tasarımcı veya fotoğrafçı ihtiyacını ortadan kaldırıyoruz. Restoran menünüz artık her zamankinden daha iştah açıcı!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-[#0D1017] border border-white/5 p-8 rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center font-bold text-xl border border-red-500/20">
              1
            </div>
            <h3 className="text-xl font-bold text-white">İletişim Formunu Doldurun</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Size özel fiyat teklifi almak ve örnek dönüşümler görmek için iletişim formumuzu doldurun. İşletmenizin adı, kaç görsel istediğiniz ve mevcut fotoğraflarınız hakkında bilgi verin.
            </p>
          </div>

          <div className="bg-[#0D1017] border border-white/5 p-8 rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center font-bold text-xl border border-red-500/20">
              2
            </div>
            <h3 className="text-xl font-bold text-white">Profesyonel Ekibimizle Tanışın</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Ekibimiz sizinle iletişime geçerek ihtiyaçlarınızı detaylıca anlayacak, örnek görseller sunacak ve süreci adım adım anlatacaktır. Her aşamada sizinle birlikte çalışarak en iyi sonucu elde etmeyi hedefliyoruz.
            </p>
          </div>

          <div className="bg-[#0D1017] border border-white/5 p-8 rounded-2xl space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center font-bold text-xl border border-red-500/20">
              3
            </div>
            <h3 className="text-xl font-bold text-white">Yüksek Dönüşüm Oranı</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Doğru görsel, sepete ekleme oranını %70 artırır. Paneliz ile profesyonel görselleriniz sayesinde müşterilerinizin dikkatini çekin, güven oluşturun ve satışlarınızı artırın.
            </p>
          </div>
        </div>
      </section>

      {/* ─── MODAL PANELİZ İLETİŞİM FORMU (AÇILIR PENCERE) ─── */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Arka Plan Flulaştırma ve Kapatma Alanı */}
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={resetForm} />

          {/* Form Kartı */}
          <div className="bg-[#0D1017] border border-white/10 rounded-3xl w-full max-w-lg p-6 md:p-8 relative z-10 max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl shadow-red-600/5">
            
            {/* Kapatma Butonu */}
            <button 
              onClick={resetForm}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {!isSubmitted ? (
              // FORM ALANI
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center pb-2">
                  <h3 className="text-2xl font-black text-white">Menünüzü Dönüştürün</h3>
                  <p className="text-xs text-gray-400 mt-1">İşletme bilgilerinizi girerek yapay zeka devrimine ilk adımı atın.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">İşletme Adı</label>
                    <input 
                      type="text" required
                      placeholder="Örn: Gurme Burger"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.businessName}
                      onChange={e => setFormData({...formData, businessName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">Adınız Soyadınız</label>
                    <input 
                      type="text" required
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.fullName}
                      onChange={e => setFormData({...formData, fullName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">İşletme Sektörü / Türü</label>
                    <input 
                      type="text" required
                      placeholder="Örn: Restoran, Kafe, Tatlıcı"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.businessType}
                      onChange={e => setFormData({...formData, businessType: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">Konum (Şehir/İlçe)</label>
                    <input 
                      type="text" required
                      placeholder="Örn: İstanbul / Kadıköy"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">Menüdeki Toplam Ürün Sayısı</label>
                    <input 
                      type="number" required min="1"
                      placeholder="Örn: 25"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.menuItemCount}
                      onChange={e => setFormData({...formData, menuItemCount: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-400">Referans Fotoğraf Sayısı</label>
                    <input 
                      type="number" required min="0"
                      placeholder="Örn: 10"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                      value={formData.referencePhotoCount}
                      onChange={e => setFormData({...formData, referencePhotoCount: e.target.value})}
                    />
                  </div>
                </div>

                {/* ANKET TARZI PLATFORM SEÇİM ALANI */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 block">Hizmet Verdiğiniz Platformlar (Birden fazla seçilebilir)</label>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {["Getir Yemek", "Yemeksepeti", "Trendyol Yemek", "Migros Yemek"].map((platform) => (
                      <label 
                        key={platform}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer select-none text-xs font-bold ${
                          formData.platforms.includes(platform)
                            ? "bg-red-500/10 border-red-500/40 text-red-400 shadow-md shadow-red-500/5"
                            : "bg-white/5 border-white/5 text-gray-400 hover:border-white/10 hover:bg-white/[0.07]"
                        }`}
                      >
                        <input 
                          type="checkbox"
                          className="hidden"
                          checked={formData.platforms.includes(platform)}
                          onChange={() => handlePlatformChange(platform)}
                        />
                        <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                          formData.platforms.includes(platform) ? "bg-red-500 border-red-500 text-white" : "border-gray-600 bg-transparent"
                        }`}>
                          {formData.platforms.includes(platform) && (
                            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        {platform}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Gönder Butonu */}
                <button
                  type="submit"
                  className="w-full py-3.5 mt-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-red-600/20 transform active:scale-98"
                >
                  Talep Oluştur
                </button>
              </form>
            ) : (
              // BAŞARILI GÖNDERİM / TEŞEKKÜR EKRANI
              <div className="text-center py-8 space-y-5 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/5">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white">İletişim Talebiniz Alındı!</h3>
                  <p className="text-sm text-gray-400 max-w-sm mx-auto leading-relaxed">
                    En kısa zamanda ekibimiz sizinle iletişime geçecektir. Dijital dönüşüm adımınızı gönülden kutlarız! ✨
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-gray-300 transition-colors"
                >
                  Kapat
                </button>
              </div>
            )}

          </div>
        </div>
      )}
      {/* ────────────────────────────────────────────────────── */}

      {/* Footer */}
      <footer className="bg-[#05070A] text-slate-500 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img 
              src="/photos/Paneliz.jpg" 
              alt="Paneliz Logo" 
              className="w-10 h-10 rounded-xl object-cover border border-white/5"
            />
            <span className="text-xl font-black text-white tracking-tight">paneliz</span>
          </div>
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Paneliz. Tüm hakları saklıdır. Profesyonel Sanal Market Görselleri Hizmetleri.
          </p>
        </div>
      </footer>

    </div>
  );
}