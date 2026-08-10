import React, { useState } from 'react';
import { APP_IMAGES } from '../data/menuData';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-[#fff8f5] text-[#211a16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CC5836]/10 text-[#CC5836] text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-sm">photo_camera</span>
            <span>บรรยากาศ & ภาพถ่าย</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211a16] mb-4">
            ภาพบรรยากาศ ครัวแม่อุบล
          </h2>
          <p className="text-base text-[#3E3631]/80">
            สัมผัสบรรยากาศความอบอุ่น เมนูปรุงสดใหม่ และรอยยิ้มของการรับประทานอาหารที่ร้าน
          </p>
        </div>

        {/* Gallery Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {APP_IMAGES.gallery.map((imgUrl, index) => (
            <div
              key={index}
              onClick={() => setActiveImage(imgUrl)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-[#dec0b8]/40 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-gray-100 ${
                index === 0 ? 'col-span-2 md:col-span-2 row-span-2 h-72 sm:h-96' : 'h-48 sm:h-64'
              }`}
            >
              <img
                src={imgUrl}
                alt={`ภาพบรรยากาศครัวแม่อุบล ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                  <span className="material-symbols-outlined text-2xl">zoom_in</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in cursor-pointer"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
            <img
              src={activeImage}
              alt="พรีวิวภาพใหญ่"
              className="w-full h-full object-contain max-h-[85vh] mx-auto rounded-3xl"
            />
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
