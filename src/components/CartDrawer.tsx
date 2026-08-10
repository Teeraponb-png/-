import React, { useState } from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [completedOrderDetails, setCompletedOrderDetails] = useState<any>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.itemTotalPrice, 0);
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 30 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const orderData = {
      orderId: `KMU-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      customerName,
      customerPhone,
      address,
      orderType,
      items: [...cartItems],
      subtotal,
      deliveryFee,
      grandTotal
    };

    setCompletedOrderDetails(orderData);
    setOrderComplete(true);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-[#dec0b8]/40">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-[#3E3631] text-[#FDF9F0] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#E5C185] text-2xl">shopping_bag</span>
            <h2 className="font-bold text-lg">ตะกร้าสั่งอาหาร</h2>
            <span className="bg-[#CC5836] text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} รายการ
            </span>
          </div>
          <button
            id="close-cart-drawer-btn"
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 text-gray-300 hover:text-white"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Order Completed Receipt Modal State */}
        {orderComplete && completedOrderDetails ? (
          <div className="p-6 overflow-y-auto flex-1 flex flex-col justify-between text-center bg-[#fff8f5]">
            <div>
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <h3 className="text-xl font-bold text-[#211a16] mb-1">สั่งอาหารเรียบร้อยแล้ว!</h3>
              <p className="text-xs text-[#3E3631]/80 mb-4">
                รหัสคำสั่งซื้อ: <span className="font-mono font-bold text-[#CC5836]">{completedOrderDetails.orderId}</span>
              </p>

              {/* Receipt Box */}
              <div className="bg-white p-4 rounded-2xl border border-[#dec0b8] text-left text-xs space-y-3 mb-6 shadow-sm">
                <div className="border-b border-dashed pb-2">
                  <div className="font-bold text-[#211a16]">{completedOrderDetails.customerName} ({completedOrderDetails.customerPhone})</div>
                  <div className="text-gray-500">
                    {completedOrderDetails.orderType === 'delivery' ? `จัดส่งที่: ${completedOrderDetails.address}` : 'รับอาหารที่ร้าน ครัวแม่อุบล'}
                  </div>
                </div>

                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {completedOrderDetails.items.map((item: CartItem, idx: number) => (
                    <div key={idx} className="flex justify-between items-start text-xs">
                      <div>
                        <span className="font-semibold">{item.menuItem.name}</span> x {item.quantity}
                        {item.options.spiceLevel && <div className="text-[10px] text-gray-500">• {item.options.spiceLevel}</div>}
                        {item.options.addEgg && <div className="text-[10px] text-gray-500">• เพิ่มไข่ดาว</div>}
                      </div>
                      <span className="font-bold">฿{item.itemTotalPrice}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed pt-2 space-y-1">
                  <div className="flex justify-between text-gray-600">
                    <span>ค่าอาหาร</span>
                    <span>฿{completedOrderDetails.subtotal}</span>
                  </div>
                  {completedOrderDetails.orderType === 'delivery' && (
                    <div className="flex justify-between text-gray-600">
                      <span>ค่าจัดส่ง</span>
                      <span>฿{completedOrderDetails.deliveryFee}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-extrabold text-sm text-[#CC5836] pt-1 border-t">
                    <span>ยอดชำระสุทธิ</span>
                    <span>฿{completedOrderDetails.grandTotal}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href="tel:0995717452"
                className="w-full py-3 rounded-full bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined text-base">call</span>
                โทรแจ้งร้านยืนยันคำสั่งซื้อ: 099-5717452
              </a>
              <button
                onClick={() => {
                  setOrderComplete(false);
                  onClose();
                }}
                className="w-full py-2.5 rounded-full bg-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-300"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        ) : (
          /* Main Cart Content */
          <>
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#fff8f5]">
                <span className="material-symbols-outlined text-6xl text-gray-300 mb-3">
                  remove_shopping_cart
                </span>
                <h3 className="font-bold text-lg text-[#211a16] mb-1">ยังไม่มีอาหารในตะกร้า</h3>
                <p className="text-xs text-[#3E3631]/70 mb-6">
                  เลือกเมนูอร่อยๆ จาก ครัวแม่อุบล แล้วกดเพิ่มลงตะกร้าได้เลยครับ
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-[#CC5836] text-white text-xs font-bold shadow-md hover:bg-[#a2391a]"
                >
                  เลือกเมนูอาหาร
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fff8f5]">
                {/* Items List */}
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white rounded-2xl border border-[#dec0b8]/40 shadow-sm flex items-center gap-3"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-bold text-sm text-[#211a16] truncate">
                            {item.menuItem.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-gray-400 hover:text-red-500"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>

                        {/* Option details */}
                        <div className="text-[11px] text-gray-500 space-y-0.5">
                          {item.options.spiceLevel && <span>เผ็ด: {item.options.spiceLevel}</span>}
                          {item.options.addEgg && <span className="ml-2">• ไข่ดาว (+10฿)</span>}
                          {item.options.notes && <div className="text-red-500 truncate">"{item.options.notes}"</div>}
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <span className="font-extrabold text-sm text-[#CC5836]">
                            ฿{item.itemTotalPrice}
                          </span>

                          <div className="flex items-center bg-[#fff8f5] border border-gray-200 rounded-full px-1 py-0.5">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full bg-white text-gray-700 flex items-center justify-center font-bold text-xs shadow-xs"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full bg-white text-gray-700 flex items-center justify-center font-bold text-xs shadow-xs"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Checkout Info Form */}
                <form id="checkout-form" onSubmit={handleCheckout} className="pt-4 border-t border-[#dec0b8]/40 space-y-3">
                  <div className="flex rounded-xl bg-gray-100 p-1">
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        orderType === 'delivery'
                          ? 'bg-[#CC5836] text-white shadow-xs'
                          : 'text-gray-600'
                      }`}
                    >
                      จัดส่งถึงบ้าน (+30฿)
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('pickup')}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        orderType === 'pickup'
                          ? 'bg-[#2D4B3E] text-white shadow-xs'
                          : 'text-gray-600'
                      }`}
                    >
                      รับที่ร้าน / ทานที่ร้าน
                    </button>
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="ชื่อผู้สั่งอาหาร *"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#dec0b8]/60 text-xs text-[#211a16] focus:outline-none focus:ring-1 focus:ring-[#CC5836]"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="เบอร์โทรศัพท์ติดต่อ *"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#dec0b8]/60 text-xs text-[#211a16] focus:outline-none focus:ring-1 focus:ring-[#CC5836]"
                    />
                  </div>

                  {orderType === 'delivery' && (
                    <div>
                      <textarea
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="ที่อยู่จัดส่งโดยละเอียด *"
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#dec0b8]/60 text-xs text-[#211a16] focus:outline-none focus:ring-1 focus:ring-[#CC5836]"
                      ></textarea>
                    </div>
                  )}

                  {/* Summary Box */}
                  <div className="bg-white p-3 rounded-xl border border-[#dec0b8]/40 text-xs space-y-1">
                    <div className="flex justify-between text-gray-600">
                      <span>รวมค่าอาหาร:</span>
                      <span>฿{subtotal}</span>
                    </div>
                    {orderType === 'delivery' && (
                      <div className="flex justify-between text-gray-600">
                        <span>ค่าบริการจัดส่ง:</span>
                        <span>฿{deliveryFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-extrabold text-sm text-[#CC5836] pt-1 border-t">
                      <span>ยอดรวมทั้งสิ้น:</span>
                      <span>฿{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    id="submit-checkout-btn"
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    <span>ยืนยันการสั่งอาหาร (฿{grandTotal})</span>
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
