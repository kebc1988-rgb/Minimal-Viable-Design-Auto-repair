import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Alex Thorne",
    role: "Tesla Model S Owner",
    content: "Finally, a shop that speaks data. They showed me the exact sensor logs. Total transparency.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Audi Q7 Owner",
    content: "Feels more like visiting an Apple Store than a mechanic. Clean, professional, and incredibly fast.",
    rating: 5
  },
  {
    name: "Marcus Chen",
    role: "BMW M4 Owner",
    content: "The diagnostic report they sent to my phone was detailed and easy to understand. Best service in the city.",
    rating: 5
  }
];

const stats = [
    { label: "Vehicles Serviced", value: "12k+" },
    { label: "Satisfaction Rate", value: "99.8%" },
    { label: "Years Active", value: "15" }
];

const SocialProof: React.FC = () => {
  return (
    <section className="py-24 bg-surface relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Stats Column */}
            <div className="space-y-12">
                 <h2 className="text-3xl md:text-5xl font-display font-bold text-heading leading-tight">
                    Trusted by drivers who value <span className="text-primary">precision</span>.
                </h2>
                <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                    {stats.map((stat, i) => (
                        <div key={i}>
                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-text uppercase tracking-wider font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reviews Column */}
            <div className="space-y-6">
                {reviews.map((review, idx) => (
                    <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/20 transition-colors">
                        <div className="flex gap-1 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                            ))}
                        </div>
                        <p className="text-heading text-lg mb-4">"{review.content}"</p>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">
                                {review.name.charAt(0)}
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">{review.name}</div>
                                <div className="text-xs text-text">{review.role}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
      </div>
    </section>
  );
};

export default SocialProof;