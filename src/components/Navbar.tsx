import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, MessageCircle, Calculator } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { THEME } from '@/src/types';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Satılık', path: '/ilanlar?type=sale' },
    { name: 'Kiralık', path: '/ilanlar?type=rent' },
    { name: 'Projeler', path: '/projeler' },
    { name: 'Ticari', path: '/ilanlar?category=commercial' },
    { name: 'Arsalar', path: '/ilanlar?category=land' },
    { name: 'Danışmanlar', path: '/danismanlar' },
    { name: 'Hakkımızda', path: '/hakkimizda' },
    { name: 'İletişim', path: '/iletisim' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 h-[80px] flex items-center transition-all duration-500 px-6 md:px-12 border-b',
        isScrolled
          ? 'bg-[#2D3436] border-orange-500/30 shadow-lg'
          : 'bg-[#2D3436]/80 backdrop-blur-sm border-orange-500/10'
      )}
    >
      <div className="w-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 flex items-center justify-center rounded-md">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-lg leading-none tracking-tight">DEMO EMLAK</span>
            <span className="text-orange-500 text-[10px] uppercase tracking-widest font-bold">Gayrimenkul</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-orange-500',
                location.pathname === link.path ? 'text-orange-500' : 'text-white/80'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link to="/admin" className="text-[10px] uppercase tracking-widest font-bold text-white/50 hover:text-orange-500 transition-colors border-r border-white/10 pr-6 mr-2">
            Yönetim Paneli
          </Link>
          <button className="px-5 py-2 border border-orange-500 text-orange-500 text-xs uppercase tracking-widest font-bold hover:bg-orange-500 hover:text-white transition-colors">
            Ücretsiz Değerleme
          </button>
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white text-xs cursor-pointer hover:border-orange-500 transition-colors">TR</div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            'lg:hidden p-2',
            isScrolled ? 'text-[#0B172A]' : 'text-white'
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 bg-[#2D3436] z-40 transition-transform duration-500 lg:hidden flex flex-col p-12',
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex justify-between items-center mb-12">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-white">DEMO EMLAK</span>
            <span className="text-[10px] uppercase tracking-widest text-orange-500">Gayrimenkul</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
            <X size={32} />
          </button>
        </div>
        <div className="flex flex-col space-y-6">
          <Link
            to="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-bold text-orange-500 hover:text-white transition-colors border-b border-white/5 pb-4"
          >
            Yönetim Paneli
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl text-white hover:text-orange-500 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="mt-auto flex flex-col space-y-4">
          <button className="bg-orange-500 text-white py-4 text-lg font-medium">
            Ücretsiz Değerleme
          </button>
          <div className="flex justify-center space-x-6 text-white/60">
            <Link to="/favoriler" onClick={() => setIsMobileMenuOpen(false)}>
              <Heart size={24} />
            </Link>
            <Calculator size={24} />
            <MessageCircle size={24} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
