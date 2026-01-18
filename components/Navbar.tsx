import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 glass-panel' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
                <Cpu className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl text-heading tracking-tight">
                AUTOTECH<span className="text-primary">.LOGIC</span>
            </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Diagnostics', 'Services', 'Membership', 'About'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-text hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="px-5 py-2.5 rounded-full bg-surface border border-white/10 text-heading text-sm font-semibold hover:border-primary/50 hover:shadow-[0_0_15px_rgba(77,163,255,0.2)] transition-all duration-300">
            Client Portal
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-heading"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-t border-white/5 p-6 flex flex-col gap-4">
           {['Diagnostics', 'Services', 'Membership', 'About'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-base font-medium text-heading hover:text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
           <button className="w-full py-3 rounded-lg bg-primary text-white font-semibold">
            Client Portal
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;