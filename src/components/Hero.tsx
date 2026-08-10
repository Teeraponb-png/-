import React from 'react';
import { APP_IMAGES } from '../data/menuData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative min-h-[85vh] pt-24 sm:pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#2D2622] text-[#FDF9F0]">
      {/* Background Image with Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={APP_IMAGES.heroBg}
          alt="บรรยากาศร้านครัวแม่อุบล"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D2622] via-[#2D2622]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D2622]/90 via-transparent to-[#2D2622]/90"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Top Floating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E5C185]/20 text-[#E5C185] border border-[#E5C185]/40 text-xs sm:text-sm font-medium mb-6 shadow-sm backdrop-blur-sm animate-fade-in">
          <span className="material-symbols-outlined text-base">restaurant</span>
          <span>ร้านอาหารตามสั่ง • หมูกระทะ • รับทำข้าวกล่อง</span>
        </div>

        {/* Main Title & Subtitle */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#FDF9F0] mb-4 leading-tight">
          ครัวแม่อุบล
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl text-[#E5C185] font-medium mb-6 tracking-wide">
          " เติมเต็มความสุขทุกมื้ออาหาร "
        </p>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#FDF9F0]/80 mb-10 leading-relaxed font-light">
          สัมผัสรสชาติอาหารโฮมเมดแท้ๆ ปรุงสดใหม่จานต่อจานด้วยวัตถุดิบคุณภาพดี
          พร้อมให้บริการอาหารตามสั่ง เมนูหมูกระทะชุดใหญ่ และข้าวกล่องสำหรับทุกโอกาส
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            id="hero-view-menu-btn"
            onClick={() => onNavigate('menu')}
            className="px-8 py-3.5 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-semibold text-base sm:text-lg shadow-xl shadow-[#CC5836]/20 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-xl">restaurant_menu</span>
            <span>ดูเมนูอาหารทั้งหมด</span>
          </button>

          <button
            id="hero-catering-btn"
            onClick={() => onNavigate('catering')}
            className="px-8 py-3.5 rounded-full bg-[#2D4B3E] hover:bg-[#1e342b] text-white font-semibold text-base sm:text-lg shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center gap-2 border border-emerald-500/30"
          >
            <span className="material-symbols-outlined text-xl">inventory_2</span>
            <span>สั่งข้าวกล่อง / จองโต๊ะ</span>
          </button>

          <a
            id="hero-call-now-btn"
            href="tel:0995717452"
            className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FDF9F0] font-medium text-base border border-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-xl text-[#E5C185]">call</span>
            <span>099-5717452</span>
          </a>
        </div>

        {/* Feature Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-white/15">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
            <span className="material-symbols-outlined text-2xl text-[#E5C185] mb-1">skillet</span>
            <div className="text-sm font-semibold text-[#FDF9F0]">ปรุงสดใหม่ทุกจาน</div>
            <div className="text-xs text-[#FDF9F0]/60">ใส่ใจรายละเอียด</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
            <span className="material-symbols-outlined text-2xl text-[#E5C185] mb-1">local_fire_department</span>
            <div className="text-sm font-semibold text-[#FDF9F0]">หมูกระทะชุดใหญ่</div>
            <div className="text-xs text-[#FDF9F0]/60">น้ำจิ้มสูตรเด็ด</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
            <span className="material-symbols-outlined text-2xl text-[#E5C185] mb-1">takeout_dining</span>
            <div className="text-sm font-semibold text-[#FDF9F0]">รับทำข้าวกล่อง</div>
            <div className="text-xs text-[#FDF9F0]/60">รองรับงานประชุม</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-center">
            <span className="material-symbols-outlined text-2xl text-[#E5C185] mb-1">schedule</span>
            <div className="text-sm font-semibold text-[#FDF9F0]">10:00 - 22:00 น.</div>
            <div className="text-xs text-[#FDF9F0]/60">เปิดบริการทุกวัน</div>
          </div>
        </div>
      </div>
    </section>
  );
};
