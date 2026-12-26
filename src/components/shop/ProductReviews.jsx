'use client';
import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, MessageSquareText, Star } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/lib/format';
import RatingStars from '@/components/shared/RatingStars';
import Pagination from '@/components/shared/Pagination';
import EmptyState from '@/components/shared/EmptyState';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';

function ReviewForm({ productId, existing }) {
  const qc = useQueryClient();
  const [rating, setRating] = useState(existing?.rating || 0);
  const [comment, setComment] = useState(existing?.comment || '');

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ['reviews', productId] });
    qc.invalidateQueries({ queryKey: ['my-review', productId] });
    qc.invalidateQueries({ queryKey: ['product', productId] });
    qc.invalidateQueries({ queryKey: ['products'] });
  };

  const save = useMutation({
    mutationFn: () => api.put(`/reviews/product/${productId}`, { rating, comment }),
    onSuccess: () => { toast.success(existing ? 'Review updated' : 'Thanks for your review!'); refresh(); },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not save your review')),
  });
  const remove = useMutation({
    mutationFn: () => api.delete(`/reviews/product/${productId}`),
    onSuccess: () => { toast.success('Review deleted'); setRating(0); setComment(''); refresh(); },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not delete your review')),
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!rating) return toast.error('Please choose a star rating'); save.mutate(); }} className="space-y-3">
      <p className="font-semibold">{existing ? 'Your review' : 'Write a review'}</p>
      <div className="flex gap-1" role="radiogroup" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setRating(n)}>
            <Star className={`h-7 w-7 transition ${n <= rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/40 hover:text-amber-400'}`} />
          </button>
        ))}
      </div>
      <Textarea rows={3} value={comment} maxLength={500} onChange={(e) => setComment(e.target.value)} placeholder="Share what you liked or did not like (optional)" aria-label="Review comment" />
      <div className="flex gap-2">
        <Button type="submit" disabled={save.isPending}>{save.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} {existing ? 'Update review' : 'Submit review'}</Button>
        {existing && <Button type="button" variant="ghost" className="text-destructive hover:text-destructive" disabled={remove.isPending} onClick={() => remove.mutate()}>Delete</Button>}
      </div>
    </form>
  );
}

function MyReview({ productId }) {
  const { data, isLoading } = useQuery({
    queryKey: ['my-review', productId],
    queryFn: async () => (await api.get(`/reviews/product/${productId}/mine`)).data,
  });
  if (isLoading) return <Skeleton className="h-40 w-full rounded-2xl" />;
  if (!data.canReview) {
    return <p className="rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">You can review this product once an order containing it has been delivered to you.</p>;
  }
  return <div className="rounded-2xl border bg-card p-4"><ReviewForm key={data.review?._id || 'new'} productId={productId} existing={data.review} /></div>;
}

export default function ProductReviews({ productId }) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['reviews', productId, page],
    queryFn: async () => (await api.get(`/reviews/product/${productId}`, { params: { page, limit: 5 } })).data,
    placeholderData: keepPreviousData,
  });

  return (
    <section className="container mx-auto px-4 pb-14">
      <h2 className="mb-6 text-2xl font-bold">Customer reviews</h2>

      {isLoading ? (
        <Skeleton className="h-64 w-full rounded-2xl" />
      ) : isError ? (
        <EmptyState title="Could not load reviews" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />
      ) : (
        <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-center gap-3">
                <p className="font-heading text-5xl font-bold">{data.summary.count ? data.summary.average : '–'}</p>
                <div>
                  <RatingStars value={data.summary.average} className="h-5 w-5" />
                  <p className="text-sm text-muted-foreground">{data.summary.count} review{data.summary.count === 1 ? '' : 's'}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-1.5">
                {data.summary.distribution.map((d) => (
                  <li key={d.stars} className="flex items-center gap-2 text-xs">
                    <span className="w-8">{d.stars} ★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-amber-400" style={{ width: data.summary.count ? `${(d.count / data.summary.count) * 100}%` : '0%' }} />
                    </div>
                    <span className="w-6 text-right text-muted-foreground">{d.count}</span>
                  </li>
                ))}
              </ul>
            </div>
            {user?.role === 'customer' && <MyReview productId={productId} />}
          </div>

          <div>
            {data.items.length === 0 ? (
              <EmptyState icon={MessageSquareText} title="No reviews yet" description="Be the first to share your experience once you have received this product." />
            ) : (
              <>
                <ul className="space-y-4">
                  {data.items.map((r) => (
                    <li key={r._id} className="rounded-2xl border bg-card p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={r.user?.photoURL || undefined} alt="" />
                          <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">{(r.user?.name || '?')[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">{r.user?.name || 'Customer'}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)} · Verified purchase</p>
                        </div>
                        <RatingStars value={r.rating} />
                      </div>
                      {r.comment && <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>}
                    </li>
                  ))}
                </ul>
                <Pagination page={data.page} pages={data.pages} onChange={setPage} />
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
