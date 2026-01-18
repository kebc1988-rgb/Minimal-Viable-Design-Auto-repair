import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0">
        {/* Abstract Grid/Engine Effect */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
        
        {/* Animated Orbs/Glows */}
        <motion.div 
            animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div 
            animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Next-Gen Auto Diagnostics
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold text-heading leading-[1.1] tracking-tight">
            Stop Guessing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">
              Start Knowing.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-text max-w-xl leading-relaxed">
            Experience transparency like never before. We combine certified mechanical expertise with advanced AI diagnostics to pinpoint issues instantly—saving you time, money, and stress.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="group relative px-8 py-4 bg-primary text-white font-semibold rounded-xl overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(77,163,255,0.4)]">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative flex items-center gap-2">
                Book a Diagnostic
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 bg-surface border border-white/10 text-heading font-medium rounded-xl hover:bg-white/5 transition-colors">
              Get Free Consultation
            </button>
          </div>

          <div className="flex items-center gap-6 pt-8 text-sm text-text/80">
            <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent-green" />
                <span>3-Year Warranty</span>
            </div>
             <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent-green" />
                <span>Real-time Updates</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Element (Right Side) */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative h-[600px]"
        >
             {/* Abstract Engine Visualization Card */}
             <div className="absolute inset-0 bg-gradient-to-tr from-surface/80 to-surface/40 backdrop-blur-md rounded-3xl border border-white/10 p-6 shadow-2xl overflow-hidden">
                {/* Simulated Dashboard UI */}
                <div className="h-full w-full relative flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="text-xs text-text font-mono">SYS.DIAG.V4.2</div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-4">
                        <div className="bg-black/40 rounded-xl p-4 border border-white/5 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                             <div className="text-xs text-primary mb-2">ENGINE HEALTH</div>
                             <div className="text-4xl font-display font-bold text-heading">98%</div>
                             <div className="mt-4 h-24 bg-[url('https://trend.framerusercontent.com/static/lines.svg')] bg-cover opacity-50"></div>
                        </div>
                        <div className="bg-black/40 rounded-xl p-4 border border-white/5 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                             <div className="text-xs text-secondary mb-2">TRANSMISSION</div>
                             <div className="text-sm text-text mb-4">Optimal performance detected. Fluid levels nominal.</div>
                             <div className="flex gap-1 h-10 items-end">
                                {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ height: '20%' }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", delay: i * 0.1 }}
                                        className="w-1/6 bg-secondary/50 rounded-sm"
                                    />
                                ))}
                             </div>
                        </div>
                        <div className="col-span-2 bg-black/40 rounded-xl p-4 border border-white/5 flex items-center justify-center relative overflow-hidden">
                             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-pulse"></div>
                             {/* Placeholder for complex car graphic */}
                             <img 
                                src="https://images.unsplash.com/photo-1542228262-3d663b306a53?q=80&w=2000&auto=format&fit=crop" 
                                alt="Engine Detail" 
                                className="w-full h-48 object-cover rounded-lg opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                             />
                             <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full border-2 border-primary/50 flex items-center justify-center backdrop-blur-sm">
                                    <Activity className="w-8 h-8 text-primary" />
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
             </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;