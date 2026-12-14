'use client';

import * as React from 'react';
import { Star } from 'lucide-react';
import { orderService } from '@/services';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface OrderReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  restaurantId: string;
  onSubmitted: () => void;
}

function StarRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-semibold">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            aria-label={`${label}: ${n}`}
            className="p-1 cursor-pointer transition-transform active:scale-90"
          >
            <Star
              className={cn(
                'h-6 w-6',
                n <= value
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-[var(--brand-border-strong)]'
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function OrderReviewModal({
  isOpen,
  onClose,
  orderId,
  restaurantId,
  onSubmitted,
}: OrderReviewModalProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const [overallRating, setOverallRating] = React.useState(5);
  const [foodRating, setFoodRating] = React.useState(5);
  const [serviceRating, setServiceRating] = React.useState(5);
  const [comment, setComment] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await orderService.submitOrderReview({
        orderId,
        restaurantId,
        overallRating,
        foodRating,
        serviceRating,
        comment: comment.trim() || undefined,
      });
      pushToast({
        type: 'success',
        title: dict.services.reviewSuccess,
      });
      onSubmitted();
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={dict.services.ratingTitle}
      subtitle={dict.services.ratingSubtitle}
      closeAriaLabel={dict.common.close}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-3 rounded-2xl bg-[var(--brand-surface-soft)] p-4 border border-[var(--brand-border)]">
          <StarRow
            label={dict.services.overallRating}
            value={overallRating}
            onChange={setOverallRating}
          />
          <StarRow
            label={dict.services.foodRating}
            value={foodRating}
            onChange={setFoodRating}
          />
          <StarRow
            label={dict.services.serviceRating}
            value={serviceRating}
            onChange={setServiceRating}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="order-review-comment"
            className="block text-sm font-medium"
          >
            {dict.services.reviewComment}
          </label>
          <textarea
            id="order-review-comment"
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={dict.services.reviewPlaceholder}
            className="w-full rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-3 text-sm focus:border-[var(--brand-primary)] focus:outline-none"
          />
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          {dict.services.submitReview}
        </Button>
      </form>
    </Modal>
  );
}
