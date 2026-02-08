import React, { useState } from 'react';
import { Review } from '@/api/entities';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star } from 'lucide-react';

export default function AddReview({ professionalId, onReviewSubmitted }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0 || !comment.trim() || !reviewerName.trim()) {
      alert('Please fill all fields and provide a rating.');
      return;
    }
    setIsSubmitting(true);
    try {
      await Review.create({
        professional_id: professionalId,
        rating,
        title,
        comment,
        reviewer_name: reviewerName,
      });
      onReviewSubmitted();
      // Reset form
      setRating(0);
      setTitle('');
      setComment('');
      setReviewerName('');
    } catch (error) {
      console.error('Failed to submit review:', error);
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-gray-50">
      <h3 className="text-lg font-semibold">Write a Review</h3>
      <div>
        <Label>Your Rating *</Label>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => {
            const starValue = i + 1;
            return (
              <Star
                key={i}
                className={`w-6 h-6 cursor-pointer transition-colors ${
                  starValue <= (hoverRating || rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
                onClick={() => setRating(starValue)}
                onMouseEnter={() => setHoverRating(starValue)}
                onMouseLeave={() => setHoverRating(0)}
              />
            );
          })}
        </div>
      </div>
       <div>
        <Label htmlFor="reviewerName">Your Name *</Label>
        <Input
          id="reviewerName"
          value={reviewerName}
          onChange={(e) => setReviewerName(e.target.value)}
          placeholder="e.g. John D."
          required
        />
      </div>
      <div>
        <Label htmlFor="reviewTitle">Review Title</Label>
        <Input
          id="reviewTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Excellent Service!"
        />
      </div>
      <div>
        <Label htmlFor="reviewComment">Your Review *</Label>
        <Textarea
          id="reviewComment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience with this professional..."
          required
        />
      </div>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </Button>
    </form>
  );
}