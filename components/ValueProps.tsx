import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Wrench, Clock } from 'lucide-react';

const features = [
  {
    icon: Scan,
    title: "Transparent Diagnostics",
    desc: "See exactly what we see. We provide digital reports with photos and data logs before any work begins.",
    img: "https://images.unsplash.com/photo-1632733711679-529326f6db12?q=80&w=2940&auto=format&fit=crop"
  },
  {
    icon: Wrench,
    title: "Precision Engineering",
    desc: "Our ASE-certified technicians use factory-level diagnostic tools to solve complex issues accurately.",
    img: "https://images.unsplash.com/photo-1530046339160-7115356bc31c?q=80&w=2940&auto=format&fit=crop"
  },
  {
    icon: Clock,
    title: "Optimized Efficiency",
    desc: "Smart scheduling and efficient workflow management get you back on the road faster without cutting corners.",
    img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2940&auto=format&fit=crop"
  }
];

const ValueProps: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-background relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-heading mb-4">
                Engineered for <span className="text-primary">Trust</span>
            </h2>
            <p className="text-text max-w-2xl mx-auto">
                Modern vehicles require modern solutions. We've rebuilt the auto repair experience from the ground up.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-surface rounded-2xl border border-white/5 overflow-hidden hover:border-primary/30 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10"></div>
              
              {/* Image Background */}
              <div className="h-48 w-full overflow-hidden">
                <img 
                    src={feature.img} 
                    alt={feature.title} 
                    className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>

              <div className="relative z-20 p-8 -mt-12">
                <div className="w-12 h-12 bg-surface border border-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(77,163,255,0.2)] transition-all">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-heading mb-3">{feature.title}</h3>
                <p className="text-text text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;