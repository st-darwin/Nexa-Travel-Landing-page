import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navbarItems } from '../constants/NavabarItems';
import logo1 from '../assets/icons/logo1.svg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-xs font-sans">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shadow-xs transition-transform group-hover:scale-105">
            <img src={logo1} alt="Nexa Travel Logo" className="w-5 h-5 object-contain" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            Nexa Travel
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          {navbarItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="hover:text-slate-950 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Get Started Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#get-started"
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wide shadow-sm shadow-slate-900/10 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200/60 shadow-xl px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {navbarItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-slate-600 hover:text-slate-900 transition-colors py-1"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <a
              href="#get-started"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold tracking-wide shadow-sm transition-all"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}