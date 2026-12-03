import React, { useState } from 'react';
import { Search, MapPin, Home, Bed, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const Hero = () => {
  const [listingType, setListingType] = useState<'sale' | 'rent'>('sale');

  return (
    <div className="relative h-[85vh] min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/luxury_istanbul_villa_hero_1787886835848.jpg"
          alt="Luxury Real Estate Istanbul"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3436]/90 via-[#2D3436]/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[650px]"
        >
          <span className="text-orange-500 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
            Mahallenizin Emlak Ortağı
          </span>
          <h1 className="text-white font-sans text-4xl md:text-6xl leading-[1.1] mb-6 font-bold">
            Evinizi Birlikte<br />Bulalım.
          </h1>
          <p className="text-white/70 text-base mb-10 max-w-[500px] leading-relaxed">
            Mahallenizdeki samimi, güvenilir ve uzman desteğiyle aradığınız evi bulmanız için yanınızdayız.
          </p>
        </motion.div>

        {/* Search Bar Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-[800px]"
        >
          <div className="bg-white p-1 shadow-2xl flex flex-col md:flex-row items-center">
            {/* Type Toggle */}
            <div className="flex items-center gap-4 px-6 py-4 border-r border-gray-100 min-w-[140px] w-full md:w-auto">
              <div className="flex flex-col grow">
                <span className="text-[10px] text-gray-400 uppercase font-bold">İşlem</span>
                <select
                  value={listingType}
                  onChange={(e) => setListingType(e.target.value as 'sale' | 'rent')}
                  className="text-sm font-semibold bg-transparent focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="sale">Satılık</option>
                  <option value="rent">Kiralık</option>
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 px-6 py-4 border-r border-gray-100 grow w-full md:w-auto">
              <div className="flex flex-col grow">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Konum</span>
                <select className="text-sm font-semibold italic bg-transparent focus:outline-none appearance-none cursor-pointer">
                  <option>İstanbul (Tümü)</option>
                  <option>Sarıyer</option>
                  <option>Beşiktaş</option>
                  <option>Kadıköy</option>
                </select>
              </div>
            </div>

            {/* Property Type */}
            <div className="flex items-center gap-4 px-6 py-4 border-r border-gray-100 grow w-full md:w-auto">
              <div className="flex flex-col grow">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Mülk Tipi</span>
                <select className="text-sm font-semibold bg-transparent focus:outline-none appearance-none cursor-pointer">
                  <option>Lüks Villa</option>
                  <option>Rezidans</option>
                  <option>Ticari</option>
                </select>
              </div>
            </div>

            <button className="bg-orange-500 text-white px-8 py-5 font-bold text-sm hover:bg-orange-600 transition-colors uppercase tracking-widest w-full md:w-auto">
              İlanları Ara
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 rotate-90 mb-4 origin-left translate-x-1/2">
          Keşfet
        </span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent" />
      </div>
    </div>
  );
};

export default Hero;
