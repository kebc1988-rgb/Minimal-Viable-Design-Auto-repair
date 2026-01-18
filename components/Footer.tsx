import React from 'react';
import { Cpu, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary/10 p-1.5 rounded-lg">
                    <Cpu className="w-5 h-5 text-primary" />
                </div>
                <span className="font-display font-bold text-lg text-heading tracking-tight">
                    AUTOTECH<span className="text-primary">.LOGIC</span>
                </span>
            </div>
            <p className="text-sm text-text leading-relaxed">
                Redefining automotive care through technology, transparency, and engineering excellence.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-heading mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-text">
                <li><a href="#" className="hover:text-primary transition-colors">Computer Diagnostics</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Engine Performance</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">EV Maintenance</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Fleet Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-heading mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-text">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-heading mb-4">Visit Us</h4>
            <address className="not-italic text-sm text-text space-y-2">
                <p>1024 Silicon Avenue</p>
                <p>Tech Park, CA 94025</p>
                <p className="pt-2">Mon-Fri: 8am - 6pm</p>
                <p>Sat: 9am - 2pm</p>
            </address>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xs text-text/60">
                &copy; 2024 AutoTech Logic. All rights reserved.
            </div>
            <div className="flex gap-6">
                <a href="#" className="text-text/60 hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="text-text/60 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="text-text/60 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;