import React, { useState, useEffect } from 'react';
import { APP_IMAGES } from '../data/menuData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  activeSection,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'หน้าแรก' },
    { id: 'about', label: 'รู้จักเรา' },
    { id: 'recommended', label: 'เมนูไฮไลท์' },
    { id: 'menu', label: 'เมนูอาหารทั้งหมด' },
    { id: 'catering', label: 'ข้าวกล่อง & จองโต๊ะ' },
    { id: 'gallery', label: 'ภาพบรรยากาศ' },
    { id: 'reviews', label: 'รีวิวลูกค้า' },
    { id: 'contact', label: 'ติดต่อร้าน' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#3E3631]/95 backdrop-blur-md text-[#FDF9F0] shadow-lg py-3'
          : 'bg-[#3E3631] text-[#FDF9F0] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          id="header-brand-btn"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <img
            src={APP_IMAGES.logo}
            alt="ครัวแม่อุบล"
            className="w-11 h-11 rounded-full object-cover border-2 border-[#E5C185] shadow-sm group-hover:scale-105 transition-transform"
          />
          <div>
            <span className="font-bold text-xl sm:text-2xl text-[#FDF9F0] block leading-tight tracking-tight group-hover:text-[#E5C185] transition-colors">
              ครัวแม่อุบล
            </span>
            <span className="text-xs text-[#E5C185]/90 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              เปิดให้บริการ 10:00 - 22:00 น.
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeSection === item.id
                  ? 'bg-[#CC5836] text-white shadow-sm'
                  : 'text-[#FDF9F0]/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Call */}
          <a
            id="header-phone-call-btn"
            href="tel:0995717452"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FDF9F0] text-xs sm:text-sm font-medium transition-all border border-white/10"
          >
            <span className="material-symbols-outlined text-sm text-[#E5C185]">call</span>
            <span>099-5717452</span>
          </a>

          {/* Cart Button */}
          <button
            id="header-cart-btn"
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-medium text-sm transition-all shadow-md active:scale-95"
            aria-label="ตะกร้าสินค้า"
          >
            <span className="material-symbols-outlined text-xl">shopping_bag</span>
            <span className="hidden sm:inline">ตะกร้า</span>
            {cartCount > 0 && (
              <span className="bg-[#2D4B3E] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#FDF9F0] hover:bg-white/10 transition-colors"
            aria-label="เมนูการใช้งาน"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#2D2622] border-t border-white/10 py-4 px-4 shadow-xl">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-between ${
                  activeSection === item.id
                    ? 'bg-[#CC5836] text-white font-semibold'
                    : 'text-[#FDF9F0]/80 hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-sm opacity-60">chevron_right</span>
              </button>
            ))}

            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href="tel:0995717452"
                className="w-full text-center py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">call</span>
                โทรสั่งอาหาร: 099-571-7452
              </a>
              <a
                href="tel:0973351263"
                className="w-full text-center py-2.5 rounded-xl bg-white/10 text-[#FDF9F0] text-sm font-medium flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">call</span>
                โทรสำรอง: 097-335-1263
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
