import React from 'react';
import { APP_IMAGES } from '../data/menuData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#211a16] text-[#FDF9F0] border-t border-white/10 pt-16 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={APP_IMAGES.logo}
                alt="ครัวแม่อุบล"
                className="w-12 h-12 rounded-full object-cover border-2 border-[#E5C185]"
              />
              <div>
                <span className="font-bold text-xl text-[#FDF9F0] block">ครัวแม่อุบล</span>
                <span className="text-xs text-[#E5C185]">เติมเต็มความสุขทุกมื้ออาหาร</span>
              </div>
            </div>
            <p className="text-xs text-[#FDF9F0]/70 leading-relaxed mb-4">
              ร้านอาหารตามสั่ง หมูกระทะ และบริการรับทำข้าวกล่องจัดเลี้ยง ปรุงสดใหม่ ใส่ใจคุณภาพ รสชาติโฮมเมดแท้ๆ
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm text-[#E5C185] uppercase tracking-wider mb-4">
              เมนูแนะนำ
            </h3>
            <ul className="space-y-2 text-xs text-[#FDF9F0]/80">
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#E5C185] transition-colors">
                  ต้มยำกุ้งรสเด็ด
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#E5C185] transition-colors">
                  ผัดไทยกุ้งสด
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#E5C185] transition-colors">
                  กะเพราหมูกรอบ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#E5C185] transition-colors">
                  หมูกระทะชุดใหญ่
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#E5C185] transition-colors">
                  ชาไทยเย็นสูตรเข้มข้น
                </button>
              </li>
            </ul>
          </div>

          {/* Service Hours */}
          <div>
            <h3 className="font-bold text-sm text-[#E5C185] uppercase tracking-wider mb-4">
              เวลาเปิด-ปิด
            </h3>
            <div className="text-xs text-[#FDF9F0]/80 space-y-2">
              <div className="flex justify-between">
                <span>วันจันทร์ - วันอาทิตย์:</span>
                <span className="font-bold text-[#FDF9F0]">10:00 - 22:00 น.</span>
              </div>
              <p className="text-[11px] text-[#FDF9F0]/60 border-t border-white/10 pt-2">
                * เปิดบริการทุกวัน ไม่มีวันหยุดนักขัตฤกษ์
              </p>
            </div>
          </div>

          {/* Contact Numbers */}
          <div>
            <h3 className="font-bold text-sm text-[#E5C185] uppercase tracking-wider mb-4">
              ติดต่อเรา
            </h3>
            <div className="space-y-2 text-xs text-[#FDF9F0]/80">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-emerald-400">call</span>
                <a href="tel:0995717452" className="hover:underline font-bold">
                  099-5717452
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-emerald-400">call</span>
                <a href="tel:0973351263" className="hover:underline font-bold">
                  097-3351263
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-[#E5C185]">location_on</span>
                <span>ร้านครัวแม่อุบล</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-[#FDF9F0]/50">
          © {new Date().getFullYear()} ครัวแม่อุบล (Krua Mae Ubon). สงวนลิขสิทธิ์ทั้งหมด.
        </div>
      </div>
    </footer>
  );
};
