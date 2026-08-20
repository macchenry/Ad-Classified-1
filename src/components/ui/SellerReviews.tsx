import { useState } from 'react';
import { Star, User as UserIcon, Loader2, MessageSquareText } from 'lucide-react';
import { Review } from '../../types';
import { Button } from './Button';
import { cn } from '../../utils/utils';

interface SellerReviewsProps {
  sellerId: string;
  initialReviews: Review[];
}

export const SellerReviews = ({ sellerId, initialReviews }: SellerReviewsProps) => {
  const [reviews, setReviews] = useState<Review[]>(
    initialReviews.filter(r => r.sellerId === sellerId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  );
  
  const [isWriting, setIsWriting] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length 
    : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const newReview: Review = {
      id: `r${Date.now()}`,
      sellerId,
      reviewerName: 'You (Guest)',
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    setReviews([newReview, ...reviews]);
    setIsWriting(false);
    setComment('');
    setRating(5);
    setIsSubmitting(false);
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            Feedback & Reviews 
            <span className="text-sm font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {reviews.length}
            </span>
          </h2>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-brand-orange">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    size={16} 
                    fill={star <= averageRating ? "currentColor" : "none"} 
                    className={star <= averageRating ? "text-brand-orange" : "text-slate-300"} 
                  />
                ))}
              </div>
              <span className="font-medium text-slate-800">{averageRating.toFixed(1)}</span>
              <span className="text-sm text-slate-500">out of 5</span>
            </div>
          )}
        </div>
        
        {!isWriting && (
          <Button onClick={() => setIsWriting(true)} className="flex items-center gap-2">
            <MessageSquareText size={16} /> Write a Review
          </Button>
        )}
      </div>

      {isWriting && (
        <form onSubmit={handleSubmit} className="mb-10 bg-slate-50 p-5 rounded-xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-4">Leave your feedback</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform"
                >
                  <Star 
                    size={24} 
                    fill={star <= rating ? "currentColor" : "none"} 
                    className={star <= rating ? "text-brand-orange" : "text-slate-300"} 
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell others about your experience with this seller..."
              className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent min-h-[100px] resize-y"
              required
            />
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={!comment.trim() || isSubmitting}>
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Submitting...
                </span>
              ) : 'Submit Review'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setIsWriting(false)} disabled={isSubmitting}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-lg border border-slate-100 border-dashed">
            <MessageSquareText size={32} className="mx-auto mb-3 text-slate-300" />
            <p className="font-medium text-slate-700">No reviews yet</p>
            <p className="text-sm">Be the first to leave feedback for this seller.</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border-b border-slate-100 last:border-0 pb-6 last:pb-0">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden flex-shrink-0 mt-1 border border-slate-200">
                  {review.reviewerAvatar ? (
                    <img src={review.reviewerAvatar} alt={review.reviewerName} className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon size={20} className="m-2.5 text-slate-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-slate-800">{review.reviewerName}</h4>
                    <span className="text-xs text-slate-400">{formatDate(review.createdAt)}</span>
                  </div>
                  <div className="flex text-brand-orange mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        size={12} 
                        fill={star <= review.rating ? "currentColor" : "none"} 
                        className={star <= review.rating ? "text-brand-orange" : "text-slate-300"} 
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed">{review.comment}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
