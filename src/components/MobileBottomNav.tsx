import React from 'react';

interface MobileBottomNavProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  cartCount,
  onOpenCart,
  activeSection,
  onNavigate
}) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#3E3631]/95 backdrop-blur-md text-[#FDF9F0] border-t border-white/10 px-2 py-1.5 shadow-2xl">
      <div className="grid grid-cols-5 gap-1 text-center">
        <button
          onClick={() => onNavigate('hero')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
            activeSection === 'hero' ? 'text-[#E5C185]' : 'text-gray-400'
          }`}
        >
          <span className="material-symbols-outlined text-xl">home</span>
          <span className="text-[10px] font-medium">หน้าแรก</span>
        </button>

        <button
          onClick={() => onNavigate('menu')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
            activeSection === 'menu' ? 'text-[#E5C185]' : 'text-gray-400'
          }`}
        >
          <span className="material-symbols-outlined text-xl">restaurant_menu</span>
          <span className="text-[10px] font-medium">เมนู</span>
        </button>

        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center py-1 text-[#CC5836] font-bold"
        >
          <div className="relative">
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#2D4B3E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">ตะกร้า</span>
        </button>

        <button
          onClick={() => onNavigate('catering')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
            activeSection === 'catering' ? 'text-[#E5C185]' : 'text-gray-400'
          }`}
        >
          <span className="material-symbols-outlined text-xl">inventory_2</span>
          <span className="text-[10px] font-medium">ข้าวกล่อง</span>
        </button>

        <a
          href="tel:0995717452"
          className="flex flex-col items-center justify-center py-1 rounded-xl text-emerald-400"
        >
          <span className="material-symbols-outlined text-xl">call</span>
          <span className="text-[10px] font-medium">โทรสั่ง</span>
        </a>
      </div>
    </div>
  );
};
