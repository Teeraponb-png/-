import React, { useState } from 'react';

export const CateringSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catering' | 'reservation'>('catering');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:30');
  const [boxes, setBoxes] = useState(30);
  const [boxPackage, setBoxPackage] = useState<'standard' | 'premium'>('standard');
  const [guests, setGuests] = useState(4);
  const [notes, setNotes] = useState('');

  const boxUnitPrice = boxPackage === 'standard' ? 60 : 85;
  const totalCateringEstimate = boxes * boxUnitPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="catering" className="py-20 bg-[#2D2622] text-[#FDF9F0] relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#CC5836]/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#2D4B3E]/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E5C185]/20 text-[#E5C185] border border-[#E5C185]/30 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-sm">inventory_2</span>
            <span>บริการพิเศษ ครัวแม่อุบล</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FDF9F0] mb-4">
            รับทำข้าวกล่องจัดเลี้ยง & สำรองโต๊ะล่วงหน้า
          </h2>
          <p className="text-base text-[#FDF9F0]/80">
            บริการข้าวกล่องคุณภาพสำหรับงานประชุม งานสัมมนา งานบุญ หรือจองโต๊ะทานอาหารที่ร้าน
          </p>
        </div>

        {/* Modal Confirmation popup after submission */}
        {formSubmitted ? (
          <div className="max-w-xl mx-auto bg-white text-[#211a16] p-8 rounded-3xl shadow-2xl border border-[#E5C185] text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">ส่งข้อมูลการสั่งจองเรียบร้อยแล้ว!</h3>
            <p className="text-sm text-[#3E3631]/80 mb-6">
              ขอบพระคุณ <strong className="text-[#CC5836]">{name}</strong> ทางร้านได้รับข้อมูล{' '}
              {activeTab === 'catering' ? `สั่งข้าวกล่องจำนวน ${boxes} กล่อง` : `จองโต๊ะสำหรับ ${guests} ท่าน`} เรียบร้อยแล้ว
              เจ้าหน้าที่จะโทรยืนยันที่เบอร์ <strong>{phone}</strong> ภายใน 15 นาที
            </p>

            <div className="bg-[#fff8f5] p-4 rounded-2xl border border-[#dec0b8] text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-500">วันที่ใช้บริการ:</span>
                <span className="font-bold">{date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">เวลา:</span>
                <span className="font-bold">{time} น.</span>
              </div>
              {activeTab === 'catering' && (
                <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-bold text-[#CC5836]">
                  <span>ประเมินราคารวม:</span>
                  <span>฿{totalCateringEstimate}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:0995717452"
                className="flex-1 py-3 rounded-full bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-base">call</span>
                โทรยืนยันด่วน 099-5717452
              </a>
              <button
                onClick={() => setFormSubmitted(false)}
                className="py-3 px-6 rounded-full bg-gray-100 text-gray-700 text-xs font-bold hover:bg-gray-200"
              >
                ทำการจองใหม่
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-6 sm:p-10 shadow-2xl">
            {/* Tab Selection */}
            <div className="flex rounded-2xl bg-black/30 p-1.5 mb-8 max-w-md mx-auto border border-white/10">
              <button
                id="catering-tab-box"
                onClick={() => setActiveTab('catering')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'catering'
                    ? 'bg-[#CC5836] text-white shadow-md'
                    : 'text-[#FDF9F0]/70 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-base">takeout_dining</span>
                <span>สั่งข้าวกล่องจัดเลี้ยง</span>
              </button>
              <button
                id="catering-tab-reservation"
                onClick={() => setActiveTab('reservation')}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'reservation'
                    ? 'bg-[#2D4B3E] text-white shadow-md'
                    : 'text-[#FDF9F0]/70 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-base">event_seat</span>
                <span>จองโต๊ะล่วงหน้า</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                    ชื่อผู้ติดต่อ <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="เช่น คุณสมชาย หรือ บริษัท สยามเทค"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                    เบอร์โทรศัพท์ <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="เช่น 081-234-5678"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                    วันที่ใช้บริการ <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                    เวลารับอาหาร / เข้าใช้บริการ <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                  />
                </div>

                {/* Specific Fields depending on Tab */}
                {activeTab === 'catering' ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                        รูปแบบเซตข้าวกล่อง
                      </label>
                      <select
                        value={boxPackage}
                        onChange={(e) => setBoxPackage(e.target.value as 'standard' | 'premium')}
                        className="w-full px-4 py-3 rounded-xl bg-[#3E3631] border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                      >
                        <option value="standard">ชุดประหยัด (ข้าวกะเพรา/ผัดไทย + ไข่ดาว) - 60 ฿/กล่อง</option>
                        <option value="premium">ชุดพรีเมียม (ต้มยำกุ้ง/หมูกรอบ + น้ำชาไทย + ผลไม้) - 85 ฿/กล่อง</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                        จำนวนกล่อง (ขั้นต่ำ 10 กล่อง)
                      </label>
                      <input
                        type="number"
                        min="10"
                        max="500"
                        value={boxes}
                        onChange={(e) => setBoxes(Number(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                      จำนวนผู้ใช้บริการ (ท่าน)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                    />
                  </div>
                )}
              </div>

              {/* Estimate Price Banner for Catering */}
              {activeTab === 'catering' && (
                <div className="p-4 rounded-2xl bg-[#CC5836]/20 border border-[#CC5836]/40 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#E5C185] font-semibold">ประมาณการราคารวม ({boxes} กล่อง)</div>
                    <div className="text-xs text-white/70">ฟรีบริการจัดส่งในระยะ 5 กม. แรก</div>
                  </div>
                  <div className="text-2xl font-extrabold text-[#E5C185]">
                    ฿{totalCateringEstimate}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-[#E5C185] uppercase tracking-wider mb-2">
                  รายละเอียดเพิ่มเติม / รายการเมนูที่ต้องการ
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="ระบุเมนูที่ต้องการ เช่น กะเพราไก่ 20 กล่อง, หมูกรอบ 10 กล่อง หรือต้องการที่นั่งโซนพัดลม/แอร์..."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                id="catering-submit-btn"
                type="submit"
                className="w-full py-4 px-8 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-bold text-base shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-xl">send</span>
                <span>
                  {activeTab === 'catering'
                    ? `ยืนยันการสั่งข้าวกล่อง (${boxes} กล่อง)`
                    : `ยืนยันการจองโต๊ะล่วงหน้า (${guests} ท่าน)`}
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
