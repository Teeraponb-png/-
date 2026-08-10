import React, { useState } from 'react';
import { Review } from '../types';
import { INITIAL_REVIEWS } from '../data/menuData';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [showReviewModal, setShowReviewModal] = useState(false);

  // New Review Form State
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [dishName, setDishName] = useState('');
  const [comment, setComment] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      author: author.trim(),
      rating,
      date: 'เมื่อครู่นี้',
      comment: comment.trim(),
      dishName: dishName.trim() || 'ลูกค้าประจำร้าน',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    };

    setReviews([newReview, ...reviews]);
    setShowReviewModal(false);
    setAuthor('');
    setDishName('');
    setComment('');
  };

  return (
    <section id="reviews" className="py-20 bg-[#f9ebe4] border-y border-[#dec0b8]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CC5836]/10 text-[#CC5836] text-xs font-bold uppercase tracking-wider mb-3">
            <span className="material-symbols-outlined text-sm">rate_review</span>
            <span>เสียงตอบรับจากลูกค้า</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211a16] mb-4">
            รีวิวความอร่อย ครัวแม่อุบล
          </h2>
          <p className="text-base text-[#3E3631]/80 mb-6">
            ความประทับใจจากลูกค้าที่ทานจริง ทั้งอาหารตามสั่ง หมูกระทะ และข้าวกล่องจัดเลี้ยง
          </p>

          {/* Rating Summary Pill */}
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-sm border border-[#dec0b8]/40">
            <div className="flex items-center text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="material-symbols-outlined text-xl">
                  star
                </span>
              ))}
            </div>
            <span className="text-lg font-extrabold text-[#211a16]">4.9 / 5.0</span>
            <span className="text-xs text-[#3E3631]/70 border-l border-gray-200 pl-3">
              จากลูกค้าประทับใจ 300+ รีวิว
            </span>
          </div>
        </div>

        {/* Action Button: Add Review */}
        <div className="text-center mb-10">
          <button
            id="open-review-modal-btn"
            onClick={() => setShowReviewModal(true)}
            className="py-3 px-6 rounded-full bg-[#2D4B3E] hover:bg-[#1e342b] text-white font-bold text-sm shadow-md transition-all inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">edit_note</span>
            <span>เขียนรีวิวความประทับใจของคุณ</span>
          </button>
        </div>

        {/* Reviews Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-[#dec0b8]/40 shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Header User */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={rev.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                    alt={rev.author}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#E5C185]"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-[#211a16]">{rev.author}</h3>
                    <div className="flex items-center gap-1 text-xs text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-sm">
                          star
                        </span>
                      ))}
                      <span className="text-gray-400 text-[11px] ml-1">{rev.date}</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#3E3631]/80 leading-relaxed mb-4 italic">
                  "{rev.comment}"
                </p>
              </div>

              {rev.dishName && (
                <div className="pt-3 border-t border-[#dec0b8]/30 flex items-center gap-1.5 text-xs text-[#CC5836] font-medium">
                  <span className="material-symbols-outlined text-sm">restaurant</span>
                  <span>เมนูที่ทาน: {rev.dishName}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#dec0b8]">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
              <h3 className="text-xl font-bold text-[#211a16] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#CC5836]">rate_review</span>
                <span>เขียนรีวิวให้ครัวแม่อุบล</span>
              </h3>
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#211a16] mb-1">ชื่อของคุณ</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="เช่น คุณอนันต์"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fff8f5] border border-[#dec0b8]/60 text-sm text-[#211a16] focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#211a16] mb-1">เมนูที่ประทับใจ</label>
                <input
                  type="text"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  placeholder="เช่น ต้มยำกุ้ง, หมูกระทะชุดใหญ่..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fff8f5] border border-[#dec0b8]/60 text-sm text-[#211a16] focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#211a16] mb-1">คะแนนความพึงพอใจ</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`p-1 text-2xl transition-transform ${
                        star <= rating ? 'text-amber-500 scale-110' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#211a16] mb-1">ความเห็นเพิ่มเติม</label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="แบ่งปันความประทับใจด้านรสชาติ การบริการ หรือบรรยากาศร้าน..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#fff8f5] border border-[#dec0b8]/60 text-sm text-[#211a16] focus:outline-none focus:ring-2 focus:ring-[#CC5836]"
                ></textarea>
              </div>

              <button
                id="submit-new-review-btn"
                type="submit"
                className="w-full py-3 rounded-full bg-[#CC5836] hover:bg-[#a2391a] text-white font-bold text-sm shadow-md"
              >
                บันทึกรีวิว
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
