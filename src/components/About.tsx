import React from 'react';
import { APP_IMAGES } from '../data/menuData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#fff8f5] text-[#211a16] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image Stack */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img
                src={APP_IMAGES.aboutBg}
                alt="บรรยากาศการทำอาหารครัวแม่อุบล"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Floating Decorative Card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 z-20 bg-[#3E3631] text-[#FDF9F0] p-5 rounded-2xl shadow-xl max-w-xs border border-white/10 hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-xl bg-[#CC5836] text-white">
                  <span className="material-symbols-outlined text-2xl">thumb_up</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#E5C185]">ความอร่อยการันตี</div>
                  <div className="text-xs text-[#FDF9F0]/80">โดยลูกค้าประจำมากกว่า 1,000+ ราย</div>
                </div>
              </div>
              <p className="text-xs text-[#FDF9F0]/70 italic">
                "อาหารอร่อย รสชาติเข้มข้นตรงใจ วัตถุดิบคุณภาพแน่นๆ"
              </p>
            </div>

            {/* Background Decorative Blob */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#CC5836]/10 rounded-full filter blur-2xl z-0"></div>
          </div>

          {/* Right Column: Story & Highlights */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CC5836]/10 text-[#CC5836] text-xs font-bold uppercase tracking-wider mb-4">
              <span className="material-symbols-outlined text-sm">favorite</span>
              <span>จุดเริ่มต้นความอร่อย</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211a16] mb-6 leading-tight">
              เรื่องราวของ <span className="text-[#CC5836]">"ครัวแม่อุบล"</span>
            </h2>

            <p className="text-base sm:text-lg text-[#3E3631]/80 leading-relaxed mb-6">
              <strong className="text-[#211a16] font-semibold">ครัวแม่อุบล (Krua Mae Ubon)</strong> เกิดขึ้นจากความตั้งใจที่จะมอบมื้ออาหารที่แสนอบอุ่นและอร่อยเหมือนคุณแม่ทำทานที่บ้าน เราคัดสรรวัตถุดิบสดใหม่ ปรุงพิถีพิถันจานต่อจาน ไม่ว่าจะเป็นอาหารตามสั่งจานเด็ด ต้มยำกุ้งรสเข้มข้น หรือชุดหมูกระทะน้ำจิ้มสูตรเด็ดครบรส
            </p>

            <p className="text-base text-[#3E3631]/80 leading-relaxed mb-8">
              นอกจากนี้ เรายังพร้อมบริการรับทำข้าวกล่องสำหรับการประชุม งานสัมมนา งานบุญ และงานจัดเลี้ยงต่างๆ ด้วยความสะอาด ปลอดภัย และจัดส่งตรงเวลาเสมอ
            </p>

            {/* Grid of Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-[#dec0b8]/40 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#CC5836]/10 text-[#CC5836] shrink-0">
                  <span className="material-symbols-outlined text-xl">verified</span>
                </div>
                <div>
                  <h3 className="font-bold text-[#211a16] text-sm mb-0.5">วัตถุดิบสดใหม่ทุกวัน</h3>
                  <p className="text-xs text-[#3E3631]/70">เลือกสรรเนื้อสัตว์ ผักสด คุณภาพสูง</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#dec0b8]/40 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#2D4B3E]/10 text-[#2D4B3E] shrink-0">
                  <span className="material-symbols-outlined text-xl">cooking</span>
                </div>
                <div>
                  <h3 className="font-bold text-[#211a16] text-sm mb-0.5">สูตรโฮมเมดเฉพาะตัว</h3>
                  <p className="text-xs text-[#3E3631]/70">น้ำซุปและน้ำจิ้มเข้มข้นถึงเครื่อง</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#dec0b8]/40 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#E5C185]/20 text-[#a2391a] shrink-0">
                  <span className="material-symbols-outlined text-xl">local_shipping</span>
                </div>
                <div>
                  <h3 className="font-bold text-[#211a16] text-sm mb-0.5">บริการข้าวกล่อง & ส่งถึงที่</h3>
                  <p className="text-xs text-[#3E3631]/70">บรรจุภัณฑ์สะอาด ส่งตรงเวลา</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#dec0b8]/40 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-orange-100 text-orange-700 shrink-0">
                  <span className="material-symbols-outlined text-xl">sentiment_very_satisfied</span>
                </div>
                <div>
                  <h3 className="font-bold text-[#211a16] text-sm mb-0.5">ราคาย่อมเยา สบายกระเป๋า</h3>
                  <p className="text-xs text-[#3E3631]/70">ให้เยอะ อิ่มอร่อย คุ้มค่าทุกบาท</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
