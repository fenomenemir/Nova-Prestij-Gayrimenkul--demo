import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0B172A] text-white pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Company Info */}
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="text-2xl font-serif tracking-widest font-bold">DEMO EMLAK</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#B9915B]">GAYRİMENKUL</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            İstanbul’un seçkin yaşam ve yatırım fırsatlarını, uzman danışmanlarımız ve veri odaklı portföy yaklaşımımızla keşfedin.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 border border-white/10 hover:border-[#B9915B] hover:text-[#B9915B] transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 hover:border-[#B9915B] hover:text-[#B9915B] transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 border border-white/10 hover:border-[#B9915B] hover:text-[#B9915B] transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-serif mb-6 border-b border-[#B9915B] inline-block pb-1">Hızlı Bağlantılar</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/ilanlar" className="hover:text-white transition-colors">Tüm İlanlar</Link></li>
            <li><Link to="/danismanlar" className="hover:text-white transition-colors">Uzman Kadromuz</Link></li>
            <li><Link to="/hakkimizda" className="hover:text-white transition-colors">Kurumsal</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Bölge Rehberi</Link></li>
            <li><Link to="/iletisim" className="hover:text-white transition-colors">İletişim</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-serif mb-6 border-b border-[#B9915B] inline-block pb-1">Hizmetlerimiz</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>Lüks Konut Danışmanlığı</li>
            <li>Ticari Gayrimenkul</li>
            <li>Yatırım Analizi</li>
            <li>Mülk Yönetimi</li>
            <li>Hukuki Destek</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-serif mb-6 border-b border-[#B9915B] inline-block pb-1">Bize Ulaşın</h4>
          <div className="flex items-start space-x-3 text-sm text-gray-400">
            <MapPin size={20} className="text-[#B9915B] shrink-0" />
            <p>Levent Mah. Meltem Sok. No:10 İş Kuleleri, Beşiktaş, İstanbul</p>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <Phone size={20} className="text-[#B9915B] shrink-0" />
            <p>+90 (212) 555 00 00</p>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-400">
            <Mail size={20} className="text-[#B9915B] shrink-0" />
            <p>info@demoemlakgayrimenkul.com</p>
          </div>
          <div className="pt-4">
            <p className="text-xs text-[#B9915B] font-medium mb-2 uppercase tracking-wider">E-Bülten Kayıt</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="E-posta adresiniz" 
                className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-[#B9915B]"
              />
              <button className="bg-[#B9915B] px-4 py-2 hover:bg-[#a6804d] transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-gray-500">
        <p>© 2024 DEMO EMLAK & GAYRİMENKUL. TÜM HAKLARI SAKLIDIR.</p>
        <div className="flex space-x-6">
          <Link to="/kvkk" className="hover:text-white transition-colors">KVKK</Link>
          <Link to="/gizlilik" className="hover:text-white transition-colors">GİZLİLİK POLİTİKASI</Link>
          <Link to="/cerez" className="hover:text-white transition-colors">ÇEREZLER</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
