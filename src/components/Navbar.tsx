import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navbarItems } from '../constants/NavabarItems';
import logo1 from '../assets/icons/logo1.svg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-4 md:inset-x-6 max-w-7xl mx-auto z-50 bg-white/85 backdrop-blur-xl border border-slate-200/80 ring-1 ring-white/50 shadow-xl shadow-slate-900/5 rounded-4xl md:rounded-3xl font-sans transition-all duration-300">
      <div className="px-6 h-17 flex rounded-lg items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/80 flex items-center justify-center shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-slate-300 group-hover:shadow-md">
            <img src={logo1} alt="Nexa Travel Logo" className="w-5 h-5 object-contain transition-transform duration-300 group-hover:rotate-6" />
          </div>
          <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Nexa Travel
          </span>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600">
          {navbarItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="relative px-4 py-2 text-slate-600 hover:text-slate-950 transition-colors duration-200 group"
            >
              <span>{item.name}</span>
              {/* Black Animated Underline */}
              <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-slate-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
            </a>
          ))}
        </nav>

        {/* Desktop Get Started Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#get-started"
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wide shadow-md shadow-slate-900/10 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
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

      {/* Mobile Menu Dropdown Drawer with Soft Slide & Fade */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-2xl border border-slate-200/80 shadow-2xl shadow-slate-900/10 rounded-4xl p-6 flex flex-col gap-4 transition-all duration-300 origin-top ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
        }`}
      >
        {navbarItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="text-base font-medium text-slate-600 hover:text-slate-900 transition-colors py-2 px-3 rounded-xl hover:bg-slate-100/80"
          >
            {item.name}
          </a>
        ))}
        <div className="pt-4 border-t border-slate-100">
          <a
            href="#get-started"
            onClick={() => setIsOpen(false)}
            className="w-full text-center block px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold tracking-wide shadow-md transition-all active:scale-95"
          >
            Get Started
          </a>
        </div>
      </div>
    </header>
  );
}