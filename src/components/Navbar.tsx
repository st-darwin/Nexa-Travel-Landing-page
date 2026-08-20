import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navbarItems } from '../constants/NavabarItems';
import logo1 from '../assets/icons/logo1.svg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Smooth scroll listener with a slight threshold to prevent jitter
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 backdrop-blur-2xl  transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] font-sans ${
        scrolled
          ? 'top-4 inset-x-4 md:inset-x-6 max-w-7xl mx-auto rounded-4xl border-slate-200/90 bg-white/85 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-950/5'
          : 'top-0 inset-x-0 rounded-none border-x-0 border-t-0 border-b-slate-200/60 bg-white/70 shadow-xs ring-0'
      }`}
    >
      {/* Fluid inner container that adapts height and padding smoothly */}
      <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'px-6 h-18' : 'px-8 md:px-12 h-20'
      }`}>
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-slate-100 border border-slate-200/90 flex items-center justify-center shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-slate-400 group-hover:shadow-md">
            <div className="absolute inset-0 bg-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <img src={logo1} alt="Nexa Travel Logo" className="w-5 h-5 object-contain transition-transform duration-300 group-hover:rotate-6 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
              Nexa Travel
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium text-slate-600">
          {navbarItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="relative px-4 py-2 rounded-xl text-slate-600 hover:text-slate-950 hover:bg-slate-100/60 transition-all duration-200 group cursor-pointer"
            >
              <span>{item.name}</span>
              {/* Animated Underline */}
              <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-slate-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left rounded-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Get Started Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#get-started"
            className="group px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wide shadow-md shadow-slate-900/10 transition-all duration-200 hover:shadow-lg  active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2.5 rounded-2xl text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown Drawer with buttery smooth entry */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-3xl border border-slate-200/90 shadow-2xl shadow-slate-900/15 rounded-3xl p-5 flex flex-col gap-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 -translate-y-3 pointer-events-none'
        }`}
      >
        {navbarItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-700 hover:text-slate-950 transition-colors py-2.5 px-4 rounded-xl hover:bg-slate-100/80 flex items-center justify-between"
          >
            <span>{item.name}</span>
          </a>
        ))}
        <div className="pt-4 mt-2 border-t border-slate-100">
          <a
            href="#get-started"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold tracking-wide shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}