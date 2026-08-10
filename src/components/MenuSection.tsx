import React, { useState, useMemo } from 'react';
import { MenuItem, CategoryType } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectItem,
  selectedCategory,
  onSelectCategory
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [spicyOnly, setSpicyOnly] = useState(false);

  const categories: { id: CategoryType; label: string; icon: string }[] = [
    { id: 'all', label: 'ทั้งหมด', icon: 'restaurant' },
    { id: 'single-dish', label: 'อาหารตามสั่ง', icon: 'skillet' },
    { id: 'side-dish', label: 'กับข้าว', icon: 'soup_kitchen' },
    { id: 'moo-krata', label: 'หมูกระทะ / ชาบู', icon: 'local_fire_department' },
    { id: 'recommended', label: 'เมนูแนะนำ', icon: 'star' },
    { id: 'beverage', label: 'เครื่องดื่ม', icon: 'local_bar' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category Filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'recommended') {
          if (!item.isRecommended) return false;
        } else if (item.category !== selectedCategory) {
          return false;
        }
      }

      // Spicy Only Filter
      if (spicyOnly && !item.spiceLevel) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchTags = item.tags?.some((t) => t.toLowerCase().includes(q));
        return matchName || matchDesc || matchTags;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, spicyOnly]);

  return (
    <section id="menu" className="py-20 bg-[#fff8f5] text-[#211a16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CC5836]/10 text-[#CC5836] text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            <span>รายการอาหารสดใหม่</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211a16] mb-4">
            เมนูอาหาร ครัวแม่อุบล
          </h2>
          <p className="text-base text-[#3E3631]/80">
            คัดสรรรสชาติโฮมเมด ปรุงสดใหม่ด้วยใจ พร้อมให้คุณเลือกทานได้ตามใจชอบ
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#dec0b8]/40 shadow-xl mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none border-b border-[#dec0b8]/30">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`menu-cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#CC5836] text-white shadow-md'
                    : 'bg-[#fff8f5] text-[#3E3631] border border-[#dec0b8]/40 hover:bg-[#f9ebe4]'
                }`}
              >
                <span className="material-symbols-outlined text-base">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search & Spicy Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                search
              </span>
              <input
                id="menu-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่ออาหาร เช่น กะเพรา, ต้มยำ, ชาไทย, หมูกระทะ..."
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-[#fff8f5] border border-[#dec0b8]/50 text-sm text-[#211a16] focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
            </div>

            {/* Spicy Filter */}
            <label className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#fff8f5] border border-[#dec0b8]/50 cursor-pointer hover:bg-[#f9ebe4] transition-colors shrink-0">
              <input
                type="checkbox"
                checked={spicyOnly}
                onChange={(e) => setSpicyOnly(e.target.checked)}
                className="w-4 h-4 text-[#CC5836] rounded focus:ring-[#CC5836]"
              />
              <span className="text-xs sm:text-sm font-medium text-[#211a16] flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-red-500">local_fire_department</span>
                เฉพาะเมนูเผ็ด
              </span>
            </label>
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-[#dec0b8]">
            <span className="material-symbols-outlined text-5xl text-gray-400 mb-3 block">
              search_off
            </span>
            <h3 className="text-lg font-bold text-[#211a16] mb-1">ไม่พบเมนูอาหารที่คุณค้นหา</h3>
            <p className="text-xs text-[#3E3631]/70 mb-4">ลองปรับเปลี่ยนคำค้นหาหรือตัวกรองหมวดหมู่อีกครั้ง</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSpicyOnly(false);
                onSelectCategory('all');
              }}
              className="px-5 py-2 rounded-full bg-[#CC5836] text-white text-xs font-bold shadow-md hover:bg-[#a2391a]"
            >
              ล้างการค้นหาทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-3xl border border-[#dec0b8]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Photo & Badges */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.isRecommended && (
                    <div className="absolute top-3 left-3 bg-[#CC5836] text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                      <span className="material-symbols-outlined text-xs">star</span>
                      <span>แนะนำ</span>
                    </div>
                  )}
                  {item.popular && (
                    <div className="absolute top-3 right-3 bg-[#2D4B3E] text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md">
                      ขายดี
                    </div>
                  )}
                </div>

                {/* Info & Action */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-lg text-[#211a16] leading-snug group-hover:text-[#CC5836] transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-extrabold text-base text-[#CC5836] shrink-0">
                        ฿{item.price}
                      </span>
                    </div>

                    <p className="text-xs text-[#3E3631]/75 line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Tag Pills */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-[#fff8f5] text-[#3E3631]/80 text-[11px] border border-[#dec0b8]/30"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    id={`add-to-cart-btn-${item.id}`}
                    onClick={() => onSelectItem(item)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#fff8f5] hover:bg-[#CC5836] text-[#CC5836] hover:text-white font-bold text-xs transition-all border border-[#CC5836]/30 flex items-center justify-center gap-2 group-hover:shadow-md"
                  >
                    <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                    <span>สั่งอาหาร / ระบุตัวเลือก</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
