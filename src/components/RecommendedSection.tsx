import React from 'react';
import { APP_IMAGES } from '../data/menuData';

interface RecommendedSectionProps {
  onSelectCategory: (category: string) => void;
}

export const RecommendedSection: React.FC<RecommendedSectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="recommended" className="py-16 bg-[#f9ebe4] border-y border-[#dec0b8]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CC5836]/10 text-[#CC5836] text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-sm">star</span>
            <span>เมนูยอดนิยมที่ไม่ควรพลาด</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211a16] tracking-tight mb-4">
            หมวดหมู่เมนูแนะนำ
          </h2>
          <p className="text-base sm:text-lg text-[#3E3631]/80">
            สัมผัสความอร่อยจาก 2 หมวดหมู่อาหารยอดฮิตประจำร้าน ครัวแม่อุบล
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: อาหารตามสั่ง */}
          <div className="group relative rounded-3xl overflow-hidden bg-white border border-[#dec0b8]/40 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between">
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={APP_IMAGES.recALaCarte}
                alt="ร้านอาหารตามสั่ง ครัวแม่อุบล"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute top-4 left-4 bg-[#CC5836] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                อาหารตามสั่ง
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <h3 className="text-2xl font-bold text-[#211a16] mb-2 group-hover:text-[#CC5836] transition-colors">
                  ร้านอาหารตามสั่งจานเด็ด
                </h3>
                <p className="text-sm sm:text-base text-[#3E3631]/80 leading-relaxed mb-6">
                  เมนูอาหารตามสั่งปรุงสดใหม่ทุกจาน ด้วยวัตถุดิบคุณภาพ กุ้ง หมูกรอบ หมูหมัก ผัดกะเพรา ต้มยำ ผัดไทย รสชาติเข้มข้น จัดจ้านถึงใจ
                </p>
              </div>

              <button
                id="rec-alacarte-btn"
                onClick={() => onSelectCategory('single-dish')}
                className="w-full py-3 px-6 rounded-2xl bg-[#CC5836] hover:bg-[#a2391a] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>เลือกดูเมนูอาหารตามสั่ง</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>

          {/* Card 2: หมูกระทะ */}
          <div className="group relative rounded-3xl overflow-hidden bg-white border border-[#dec0b8]/40 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between">
            <div className="relative h-64 sm:h-72 overflow-hidden">
              <img
                src={APP_IMAGES.recMooKrata}
                alt="หมูกระทะ ครัวแม่อุบล"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute top-4 left-4 bg-[#2D4B3E] text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                หมูกระทะ / ชาบู
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <h3 className="text-2xl font-bold text-[#211a16] mb-2 group-hover:text-[#2D4B3E] transition-colors">
                  หมูกระทะชุดใหญ่ & สุกี้
                </h3>
                <p className="text-sm sm:text-base text-[#3E3631]/80 leading-relaxed mb-6">
                  ชุดหมูกระทะสุดคุ้ม หมูหมักนุ่มละมุนลิ้น ซีฟู้ดสด น้ำซุปกลมกล่อม และน้ำจิ้มสุกี้สูตรเด็ดของทางร้าน เหมาะสำหรับปาร์ตี้และทานกับครอบครัว
                </p>
              </div>

              <button
                id="rec-mookrata-btn"
                onClick={() => onSelectCategory('moo-krata')}
                className="w-full py-3 px-6 rounded-2xl bg-[#2D4B3E] hover:bg-[#1e342b] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>เลือกดูชุดหมูกระทะ</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
