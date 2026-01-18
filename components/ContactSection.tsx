import React from 'react';
import { ArrowRight, Calendar, MessageSquare, Phone } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-surface border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                
                {/* Text Side */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-3xl font-display font-bold text-heading mb-4">Ready to optimize your vehicle?</h2>
                        <p className="text-text">
                            Schedule your precision diagnostic today. No hidden fees, just data-driven results.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-heading">
                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-primary" />
                            </div>
                            <span>Next available slot: <span className="text-primary font-semibold">Today, 2:00 PM</span></span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-heading">
                            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                                <Phone className="w-5 h-5 text-primary" />
                            </div>
                            <span>Direct Line: +1 (800) 555-0199</span>
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <form className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text uppercase tracking-wider">Full Name</label>
                        <input 
                            type="text" 
                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-heading focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-text/30"
                            placeholder="John Doe"
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text uppercase tracking-wider">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-heading focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-text/30"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-text uppercase tracking-wider">Vehicle Issue (Optional)</label>
                        <textarea 
                            rows={3}
                            className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-heading focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-text/30 resize-none"
                            placeholder="Describe the symptoms..."
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group">
                        Schedule Inspection
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <p className="text-center text-xs text-text/50 pt-2">
                        Free cancellation up to 24 hours before appointment.
                    </p>
                </form>

            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;