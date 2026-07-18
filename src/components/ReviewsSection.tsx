import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, PenTool, ThumbsUp, Filter, Check, ShieldAlert } from 'lucide-react';
import { REVIEWS_DATA } from '../data';
import { Review } from '../types';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [filter, setFilter] = useState<string>('all');
  
  // Review form states
  const [author, setAuthor] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [showForm, setShowForm] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const starDistribution = [
    { stars: 5, count: 85, percent: '62%' },
    { stars: 4, count: 32, percent: '23%' },
    { stars: 3, count: 12, percent: '9%' },
    { stars: 2, count: 6, percent: '4%' },
    { stars: 1, count: 3, percent: '2%' },
  ];

  const filteredReviews = filter === 'all'
    ? reviews
    : reviews.filter(r => r.source.toLowerCase() === filter);

  // Dynamic Average calculation
  const totalReviewsCount = 138 + (reviews.length - REVIEWS_DATA.length);
  const averageRating = (
    (138 * 4.3 + reviews.slice(REVIEWS_DATA.length).reduce((sum, r) => sum + r.rating, 0)) / 
    totalReviewsCount
  ).toFixed(1);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newReview: Review = {
      id: 'r-user-' + Date.now(),
      author: author,
      rating: rating,
      date: 'Just now',
      comment: comment,
      source: 'Visitor'
    };

    setReviews([newReview, ...reviews]);
    setFormSubmitted(true);
    
    // reset form fields
    setAuthor('');
    setRating(5);
    setComment('');
    
    setTimeout(() => {
      setFormSubmitted(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <div className="bg-brand-cream/30 py-12 sm:py-16 border-b border-brand-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] mb-3 text-brand-gold block">Guest Testimonials</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-brown">
            Guest Reviews & Feedback
          </h2>
          <p className="mt-4 text-sm text-brand-brown/80 leading-relaxed max-w-2xl mx-auto">
            We take pride in our service. See what our visitors are saying about their hotel accommodations, the cozy Shecha atmosphere, and our delicious raw beef and local fish dishes.
          </p>
        </div>

        {/* Aggregated Reviews Dashboard Panel */}
        <div className="bg-white border border-brand-border p-6 md:p-8 max-w-4xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Big Number Average */}
          <div className="md:col-span-4 text-center border-b md:border-b-0 md:border-r border-brand-border/60 pb-6 md:pb-0 md:pr-8">
            <span className="font-serif font-bold text-6xl text-brand-gold tracking-tight">{averageRating}</span>
            <div className="flex justify-center my-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(parseFloat(averageRating))
                      ? 'text-brand-gold fill-brand-gold'
                      : 'text-brand-sand'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-brand-brown/70 font-semibold uppercase tracking-wider">Based on {totalReviewsCount} guest reviews</p>
            <p className="text-[10px] text-brand-brown/40 font-mono mt-2 uppercase tracking-widest">Google & Tripadvisor</p>
          </div>

          {/* Bar Charts Graph */}
          <div className="md:col-span-5 space-y-2.5">
            {starDistribution.map((row) => (
              <div key={row.stars} className="flex items-center text-xs text-brand-brown">
                <span className="w-3 font-bold">{row.stars}</span>
                <Star className="h-3.5 w-3.5 text-brand-gold fill-brand-gold mx-2" />
                <div className="flex-1 bg-brand-sand h-2 overflow-hidden">
                  <div
                    className="bg-brand-brown h-full"
                    style={{ width: row.percent }}
                  />
                </div>
                <span className="w-8 text-right font-bold text-brand-brown/50 pl-2">{row.count}</span>
              </div>
            ))}
          </div>

          {/* Write Review CTA Button */}
          <div className="md:col-span-3 text-center md:pl-4">
            <div className="bg-brand-cream border border-brand-border p-4 flex flex-col items-center">
              <MessageSquare className="h-6 w-6 text-brand-gold mb-2" />
              <h4 className="font-serif font-bold text-xs text-brand-brown">Visited Us?</h4>
              <p className="text-[10px] text-brand-brown/60 mt-1 leading-normal">Your feedback helps our staff maintain pristine high-end standards!</p>
              <button
                onClick={() => setShowForm(!showForm)}
                className="mt-4 w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-2.5 hover:bg-brand-brown/95 transition-all cursor-pointer"
                id="toggle-write-review-btn"
              >
                {showForm ? 'Cancel Review' : 'Write a Review'}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic review form overlay */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden max-w-2xl mx-auto mb-10"
            >
              <div className="bg-white border border-brand-border p-6">
                {formSubmitted ? (
                  <div className="text-center py-8">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center border border-brand-gold bg-brand-cream text-brand-gold mb-3">
                      <Check className="h-5 w-5" />
                    </div>
                    <h4 className="font-serif font-bold text-base text-brand-brown">Thank you!</h4>
                    <p className="text-xs text-brand-brown/70 mt-1">Your guest review was successfully shared with the community.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <h3 className="font-serif font-bold text-base text-brand-brown flex items-center space-x-1.5 pb-2 border-b border-brand-border">
                      <PenTool className="h-4 w-4 text-brand-gold" />
                      <span>Write Your Wubete Review</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder="e.g. Samuel G."
                          className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Rating Stars</label>
                        <div className="flex items-center space-x-1.5 h-9">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setRating(star)}
                              className="text-brand-gold hover:scale-110 transition-transform cursor-pointer"
                            >
                              <Star className={`h-6 w-6 ${star <= rating ? 'fill-brand-gold text-brand-gold' : 'text-brand-sand'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-brand-brown/50 uppercase tracking-widest block mb-1">Your Feedback Comment</label>
                      <textarea
                        required
                        rows={3}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Tell us about the cozy rooms, delicious raw beef cuts, garden environment or staff hospitality..."
                        className="w-full text-xs border border-brand-border p-2.5 outline-none focus:border-brand-gold bg-brand-sand/10 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-brown text-white text-xs font-bold uppercase tracking-widest py-3 hover:bg-brand-brown/95 transition-all cursor-pointer"
                    >
                      Publish Review
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters and List */}
        <div className="max-w-3xl mx-auto">
          {/* Platform Filters */}
          <div className="flex items-center justify-between border-b border-brand-border/60 pb-3 mb-6">
            <div className="flex items-center space-x-1.5 text-xs text-brand-brown/60 font-bold uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5 text-brand-gold" />
              <span>Filter Source:</span>
            </div>
            
            <div className="flex space-x-1">
              {['all', 'google', 'tripadvisor', 'visitor'].map((plat) => (
                <button
                  key={plat}
                  onClick={() => setFilter(plat)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border ${
                    filter === plat
                      ? 'bg-brand-brown text-white border-brand-brown'
                      : 'border-brand-border/40 text-brand-brown/60 hover:bg-brand-sand/30 bg-white'
                  }`}
                >
                  {plat}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((rev) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={rev.id}
                  className="bg-white border border-brand-border p-5 hover:shadow-xs transition-all relative"
                >
                  {/* Top line writer and rating */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif font-bold text-sm text-brand-brown">{rev.author}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        {/* Rating stars */}
                        <div className="flex space-x-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < rev.rating ? 'fill-brand-gold text-brand-gold' : 'text-brand-sand'}`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-brand-brown/30">•</span>
                        <span className="text-[10px] text-brand-brown/50">{rev.date}</span>
                        {rev.edited && (
                          <>
                            <span className="text-[10px] text-brand-brown font-bold uppercase tracking-wider bg-brand-sand border border-brand-border px-2 py-0.5 ml-2">Featured Post</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Source badge label */}
                    <span className="text-[9px] font-mono tracking-widest font-bold px-2.5 py-1 uppercase border border-brand-border bg-brand-cream text-brand-brown">
                      {rev.source}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-brand-brown/80 mt-3 leading-relaxed font-sans">
                    "{rev.comment}"
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredReviews.length === 0 && (
              <div className="text-center py-12 bg-white border border-dashed border-brand-border/60">
                <ShieldAlert className="h-8 w-8 text-brand-brown/40 mx-auto mb-2" />
                <p className="text-xs text-brand-brown/60 font-bold uppercase tracking-wider">No reviews found for "{filter}"</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
