"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  MapPin, 
  Calendar, 
  PenTool, 
  CheckCircle2, 
  HelpCircle,
  Phone,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  ChevronDown
} from "lucide-react";
import { REVIEWS, BUSINESS_INFO } from "@/lib/constants";
import CTASection from "@/components/sections/CTASection";

// Available locations for filter
const LOCATIONS = ["All Locations", "Columbus", "Dublin", "Westerville", "Hilliard", "Upper Arlington"];

// Stats star distributions
const STAR_STATS = [
  { rating: 5, percent: 96, count: 1204 },
  { rating: 4, percent: 3, count: 38 },
  { rating: 3, percent: 1, count: 12 },
  { rating: 2, percent: 0, count: 0 },
  { rating: 1, percent: 0, count: 0 }
];

export default function ReviewsPage() {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedRating, setSelectedRating] = useState("all"); // all, 5, 4
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Form states
  const [formName, setFormName] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState("");

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formText || !formLocation) return;
    
    // Create new review object
    const newReview = {
      name: formName,
      location: formLocation,
      stars: formRating,
      text: formText,
      date: "Just now"
    };

    setReviewsList([newReview, ...reviewsList]);
    setReviewSubmitted(true);
    
    // Clear form
    setFormName("");
    setFormLocation("");
    setFormRating(5);
    setFormText("");
  };

  // Filter logic
  const filteredReviews = reviewsList.filter((review) => {
    const matchesLoc = selectedLocation === "All Locations" || 
      review.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    const matchesRating = selectedRating === "all" || 
      review.stars === parseInt(selectedRating);

    return matchesLoc && matchesRating;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hvac-navy text-white overflow-hidden py-20 lg:py-28 flex items-center min-h-[50vh]">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: "url('/images/reviews_satisfaction.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-hvac-navy via-hvac-navy/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-hvac-navy via-transparent to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 z-10 w-full relative">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-hvac-orange/20 border border-hvac-orange/30 px-3.5 py-1.5 rounded-full self-start text-hvac-orange text-xs font-black uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Customer Satisfaction</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-100">
              Columbus Reviews & <span className="text-hvac-blue">Testimonials</span>
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
              We take pride in providing premium service. Read what our Columbus area neighbors have to say about our heating and cooling solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Ratings Stats Dashboard */}
      <section className="max-w-6xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Large Average Score */}
          <div className="md:col-span-4 text-center border-r border-slate-100 flex flex-col justify-center py-4">
            <span className="text-5xl md:text-6xl font-black text-hvac-navy leading-none">
              {BUSINESS_INFO.rating}
            </span>
            <div className="flex justify-center gap-1.5 my-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current text-hvac-orange" />
              ))}
            </div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Based on {BUSINESS_INFO.reviewsCount} Local Reviews
            </span>
          </div>

          {/* Progress Bars */}
          <div className="md:col-span-5 flex flex-col gap-2">
            {STAR_STATS.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs font-bold text-slate-600">
                <span className="w-12 text-right shrink-0">{stat.rating} Stars</span>
                <div className="flex-grow h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-hvac-orange rounded-full" 
                    style={{ width: `${stat.percent}%` }}
                  ></div>
                </div>
                <span className="w-10 shrink-0 text-slate-400 font-medium">{stat.percent}%</span>
              </div>
            ))}
          </div>

          {/* Submit Review Button */}
          <div className="md:col-span-3 text-center flex flex-col gap-3 justify-center items-center py-4">
            <span className="text-xs text-slate-500 font-semibold leading-relaxed">Have we worked on your home comfort?</span>
            <button
              onClick={() => {
                setShowSubmitForm(!showSubmitForm);
                setReviewSubmitted(false);
              }}
              className="bg-hvac-navy hover:bg-slate-800 text-white font-extrabold py-3.5 px-6 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-md"
            >
              <PenTool className="w-4 h-4" />
              <span>Leave A Review</span>
            </button>
          </div>
        </div>
      </section>

      {/* Review Submission Form Container */}
      <AnimatePresence>
        {showSubmitForm && (
          <motion.section 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="max-w-3xl mx-auto px-4 mt-8 overflow-hidden"
          >
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-150 shadow-xl">
              {!reviewSubmitted ? (
                <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-2">
                    <h3 className="font-extrabold text-base text-hvac-navy flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-hvac-orange" />
                      <span>Write A Review</span>
                    </h3>
                    <button 
                      type="button"
                      onClick={() => setShowSubmitForm(false)}
                      className="text-xs font-bold text-slate-400 hover:text-slate-600"
                    >
                      Close Form
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label htmlFor="rev-name" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Name</label>
                      <input
                        id="rev-name"
                        type="text"
                        required
                        placeholder="John D."
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="rev-loc" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Location (City)</label>
                      <input
                        id="rev-loc"
                        type="text"
                        required
                        placeholder="Dublin, OH"
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Your Rating</span>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setFormRating(starVal)}
                          className="focus:outline-none hover:scale-110 transition-transform"
                        >
                          <Star 
                            className={`w-6 h-6 ${
                              starVal <= formRating 
                                ? "fill-current text-hvac-orange" 
                                : "text-slate-300"
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="rev-text" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Review Comments</label>
                    <textarea
                      id="rev-text"
                      rows={3}
                      required
                      placeholder="Share your experience with our dispatchers, pricing, and technicians..."
                      value={formText}
                      onChange={(e) => setFormText(e.target.value)}
                      className="w-full px-4 py-3 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-hvac-blue focus:border-transparent transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-hvac-orange hover:bg-hvac-orange/95 text-white font-extrabold py-3.5 rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Submit Review</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xl font-extrabold animate-bounce">
                    ✓
                  </div>
                  <h4 className="font-extrabold text-base text-hvac-navy">Review Submitted Successfully!</h4>
                  <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                    Thank you! Your testimonial has been loaded. Your feedback helps us continue providing the highest quality HVAC services in Columbus.
                  </p>
                  <button
                    onClick={() => setReviewSubmitted(false)}
                    className="text-xs font-bold text-hvac-blue hover:underline mt-2"
                  >
                    Submit Another Review
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Filter and Reviews Listing */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        {/* Filters Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-10 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap gap-2">
            {LOCATIONS.map((loc) => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={`text-xs py-2.5 px-4 rounded-xl border font-bold transition-all ${
                  selectedLocation === loc
                    ? "bg-hvac-navy text-white border-hvac-navy shadow-sm"
                    : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rating</span>
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-2.5 text-xs font-bold rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-hvac-blue transition-all"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars only</option>
              <option value="4">4 Stars only</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review, idx) => (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-md flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-hvac-navy">{review.name}</h3>
                        <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{review.location}</span>
                        </span>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(review.stars)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current text-hvac-orange" />
                        ))}
                      </div>
                    </div>

                    {/* Text */}
                    <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="border-t border-slate-50 pt-4 mt-6 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{review.date}</span>
                    </span>
                    <span className="text-green-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 fill-current" />
                      <span>Verified Client</span>
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                layout
                className="col-span-full text-center py-12 bg-white rounded-3xl border border-slate-100 p-8 shadow-inner"
              >
                <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <h4 className="font-extrabold text-sm text-hvac-navy">No Reviews Found</h4>
                <p className="text-xs text-slate-500 mt-1">Try clearing or changing your rating/location filters.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Main CTA Section */}
      <CTASection />
    </div>
  );
}
