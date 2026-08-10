import React from 'react';
import { APP_IMAGES } from '../data/menuData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#3E3631] text-[#FDF9F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5C185]/20 text-[#E5C185] border border-[#E5C185]/30 text-xs font-bold uppercase tracking-wider mb-4">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span>ข้อมูลการติดต่อ & แผนที่ร้าน</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FDF9F0] mb-6">
              มาสัมผัสความอร่อยที่ <span className="text-[#E5C185]">ครัวแม่อุบล</span>
            </h2>

            <p className="text-base text-[#FDF9F0]/80 leading-relaxed mb-8">
              ร้านตั้งอยู่ในทำเลที่เดินทางสะดวก บรรยากาศเป็นกันเอง มีที่จอดรถรองรับลูกค้าทุกท่าน พร้อมต้อนรับทั้งมื้อกลางวัน มื้อเย็น และปาร์ตี้หมูกระทะยามค่ำคืน
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#CC5836] text-white shrink-0">
                  <span className="material-symbols-outlined text-2xl">schedule</span>
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#E5C185] mb-1">เวลาทำการ</h3>
                  <p className="text-sm text-[#FDF9F0]/90">เปิดให้บริการทุกวัน: 10:00 น. - 22:00 น.</p>
                  <p className="text-xs text-[#FDF9F0]/60">(รับออเดอร์สุดท้ายเวลา 21:30 น.)</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-700 text-white shrink-0">
                  <span className="material-symbols-outlined text-2xl">call</span>
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#E5C185] mb-1">เบอร์โทรศัพท์สั่งอาหาร / จองโต๊ะ</h3>
                  <div className="flex flex-wrap gap-4 text-sm font-semibold">
                    <a href="tel:0995717452" className="hover:text-[#E5C185] underline flex items-center gap-1">
                      099-5717452 (สายหลัก)
                    </a>
                    <a href="tel:0973351263" className="hover:text-[#E5C185] underline flex items-center gap-1">
                      097-3351263 (สายสำรอง)
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#2D4B3E] text-white shrink-0">
                  <span className="material-symbols-outlined text-2xl">near_me</span>
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#E5C185] mb-1">ที่ตั้งร้าน</h3>
                  <p className="text-sm text-[#FDF9F0]/90">
                    ร้านครัวแม่อุบล หน้าหมู่บ้าน/ย่านชุมชน ใกล้จุดจอดรถเดินทางสะดวก
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap gap-3">
              <a
                id="contact-call-btn"
                href="tel:0995717452"
                className="py-3 px-6 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">call</span>
                <span>โทรสั่งอาหารด่วน</span>
              </a>

              <a
                id="contact-line-btn"
                href="https://line.me"
                target="_blank"
                rel="noreferrer"
                className="py-3 px-6 rounded-full bg-[#2D4B3E] hover:bg-[#1e342b] text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>เพิ่มเพื่อน LINE ร้าน</span>
              </a>
            </div>
          </div>

          {/* Right Map Preview */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#E5C185]/30 shadow-2xl h-96 group bg-black/40">
              <img
                src={APP_IMAGES.mapBg}
                alt="แผนที่ร้านครัวแม่อุบล"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="bg-[#3E3631]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-[#FDF9F0]">ตำแหน่งร้าน ครัวแม่อุบล</div>
                    <div className="text-xs text-[#E5C185]">กดเพื่อเปิด Google Maps นำทาง</div>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-[#CC5836] text-white hover:bg-[#a2391a] transition-colors shadow-md"
                  >
                    <span className="material-symbols-outlined text-xl">map</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
