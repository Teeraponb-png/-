import React, { useState } from 'react';
import { MenuItem, CartItemOption } from '../types';

interface DishModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, options: CartItemOption) => void;
}

export const DishModal: React.FC<DishModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState<string>(
    item.spiceLevel === 0 ? 'ไม่เผ็ด' : item.spiceLevel === 1 ? 'เผ็ดน้อย' : 'เผ็ดปกติ'
  );
  const [addEgg, setAddEgg] = useState(false);
  const [notes, setNotes] = useState('');

  const eggPrice = addEgg ? 10 : 0;
  const unitPrice = item.price + eggPrice;
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(item, quantity, {
      spiceLevel,
      addEgg,
      notes: notes.trim()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#dec0b8] flex flex-col max-h-[90vh]">
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 bg-gray-100 shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <button
            id="dish-modal-close-btn"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
          {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
            <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
              <span className="material-symbols-outlined text-sm">local_fire_department</span>
              <span>ระดับความเผ็ด {item.spiceLevel}/3</span>
            </div>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-2xl font-bold text-[#211a16]">{item.name}</h3>
              <div className="text-2xl font-extrabold text-[#CC5836] shrink-0">
                ฿{item.price}
              </div>
            </div>

            <p className="text-sm text-[#3E3631]/80 leading-relaxed mb-6">
              {item.description}
            </p>

            {/* Customizations */}
            <div className="space-y-5 border-t border-[#dec0b8]/30 pt-4">
              {/* Spice Level Option */}
              {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
                <div>
                  <label className="block text-xs font-bold text-[#211a16] uppercase tracking-wider mb-2">
                    ระดับความเผ็ด
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['ไม่เผ็ด', 'เผ็ดน้อย', 'เผ็ดปกติ', 'เผ็ดมาก'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSpiceLevel(level)}
                        className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                          spiceLevel === level
                            ? 'bg-[#CC5836] text-white border-[#CC5836] shadow-sm'
                            : 'bg-[#fff8f5] text-[#3E3631] border-[#dec0b8]/50 hover:bg-[#f9ebe4]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Egg Addon for Single Dishes */}
              {item.category === 'single-dish' && (
                <div>
                  <label className="block text-xs font-bold text-[#211a16] uppercase tracking-wider mb-2">
                    ตัวเลือกเพิ่มเติม
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-2xl bg-[#fff8f5] border border-[#dec0b8]/40 cursor-pointer hover:bg-[#f9ebe4] transition-colors">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={addEgg}
                        onChange={(e) => setAddEgg(e.target.checked)}
                        className="w-4 h-4 text-[#CC5836] rounded focus:ring-[#CC5836]"
                      />
                      <span className="text-sm font-medium text-[#211a16]">เพิ่มไข่ดาวทรงเครื่อง</span>
                    </div>
                    <span className="text-xs font-bold text-[#CC5836]">+10 ฿</span>
                  </label>
                </div>
              )}

              {/* Special Instructions Note */}
              <div>
                <label className="block text-xs font-bold text-[#211a16] uppercase tracking-wider mb-2">
                  หมายเหตุเพิ่มเติมถึงพ่อครัว
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="เช่น ไม่ใส่ผักชี้, แยกซอส, ขอเผ็ดน้อยเป็นพิเศษ..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#dec0b8]/60 bg-[#fff8f5] text-sm text-[#211a16] focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                />
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="mt-8 pt-4 border-t border-[#dec0b8]/40 flex items-center justify-between gap-4">
            {/* Quantity Controls */}
            <div className="flex items-center bg-[#fff8f5] border border-[#dec0b8]/60 rounded-full p-1">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-full bg-white text-[#211a16] flex items-center justify-center font-bold shadow-sm hover:bg-gray-100 disabled:opacity-50"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-sm text-[#211a16]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full bg-white text-[#211a16] flex items-center justify-center font-bold shadow-sm hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Add to Cart Submit */}
            <button
              id="dish-modal-add-cart-submit"
              type="submit"
              className="flex-1 py-3 px-6 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">shopping_bag</span>
              <span>เพิ่มลงตะกร้า • ฿{totalPrice}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
