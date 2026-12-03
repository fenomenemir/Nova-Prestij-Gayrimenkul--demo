import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, Grid, List, Map as MapIcon, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PropertyCard from '@/src/components/PropertyCard';
import { cn } from '@/src/lib/utils';

const ListingListPage = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Mock results
  const results = Array(12).fill({
    id: 'L-MOCK',
    title: 'Modern Mimari Harikası Rezidans',
    type: 'sale',
    category: 'residential',
    propertyType: 'Daire',
    price: 12500000,
    currency: 'TRY',
    location: { city: 'İstanbul', district: 'Sarıyer', neighborhood: 'Maslak', address: 'Maslak Cad.' },
    features: { roomCount: '3+1', grossArea: 180, netArea: 165, buildingAge: '0', floor: '25', totalFloors: '40', heating: 'MerkeziPayÖlçer', bathrooms: 2, balcony: true, furnished: false, parking: true, inSite: true, suitableForCredit: true },
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200'],
    agentId: 'A1',
    status: 'active',
    isFeatured: false,
    createdAt: '',
    updatedAt: ''
  });

  return (
    <div className="bg-[#F6F3ED] min-h-screen pt-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto py-12">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-serif text-[#0B172A] mb-4">Gayrimenkul Portföyümüz</h1>
            <p className="text-gray-500 text-sm">{results.length} ilan bulundu</p>
          </div>

          <div className="flex items-center space-x-4">
            {/* View Toggle */}
            <div className="hidden md:flex bg-white border border-gray-100 p-1 rounded-sm">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn("p-2 transition-colors", viewMode === 'grid' ? "bg-[#0B172A] text-white" : "text-gray-400 hover:text-[#0B172A]")}
              >
                <Grid size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={cn("p-2 transition-colors", viewMode === 'list' ? "bg-[#0B172A] text-white" : "text-gray-400 hover:text-[#0B172A]")}
              >
                <List size={20} />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={cn("p-2 transition-colors", viewMode === 'map' ? "bg-[#0B172A] text-white" : "text-gray-400 hover:text-[#0B172A]")}
              >
                <MapIcon size={20} />
              </button>
            </div>

            <button 
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center space-x-2 bg-white border border-gray-100 px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#0B172A] hover:bg-gray-50 transition-colors lg:hidden"
            >
              <SlidersHorizontal size={16} />
              <span>Filtrele</span>
            </button>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8">
            <div className="bg-white p-8 shadow-sm border border-gray-50">
              <h3 className="font-serif text-xl text-[#0B172A] mb-8 pb-4 border-b border-[#B9915B]">Filtreleme</h3>
              
              <div className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">İlan No / Kelime</label>
                  <div className="relative">
                    <input type="text" className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" placeholder="Ara..." />
                    <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" />
                  </div>
                </div>

                {/* Listing Type */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">İşlem Türü</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="bg-[#0B172A] text-white py-2 text-[10px] font-bold uppercase tracking-wider">Satılık</button>
                    <button className="bg-gray-50 text-[#0B172A] py-2 text-[10px] font-bold uppercase tracking-wider hover:bg-gray-100">Kiralık</button>
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Fiyat Aralığı (TL)</label>
                  <div className="flex items-center space-x-2">
                    <input type="number" className="w-full bg-gray-50 border-none p-3 text-xs focus:ring-1 focus:ring-[#B9915B]" placeholder="Min" />
                    <span className="text-gray-300">-</span>
                    <input type="number" className="w-full bg-gray-50 border-none p-3 text-xs focus:ring-1 focus:ring-[#B9915B]" placeholder="Max" />
                  </div>
                </div>

                {/* Room Count */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Oda Sayısı</label>
                  <select className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B] appearance-none">
                    <option>Seçiniz</option>
                    <option>1+1</option>
                    <option>2+1</option>
                    <option>3+1</option>
                    <option>4+1</option>
                    <option>5+</option>
                  </select>
                </div>

                {/* Features (Checkboxes) */}
                <div className="space-y-3 pt-4 border-t border-gray-50">
                  {['Eşyalı', 'Site İçerisinde', 'Otoparklı', 'Krediye Uygun'].map((f) => (
                    <label key={f} className="flex items-center space-x-3 cursor-pointer group">
                      <div className="w-5 h-5 border border-gray-200 bg-gray-50 group-hover:border-[#B9915B] transition-colors flex items-center justify-center">
                        <div className="w-3 h-3 bg-[#B9915B] scale-0 group-hover:scale-100 transition-transform" />
                      </div>
                      <span className="text-xs text-gray-600 group-hover:text-[#0B172A] transition-colors">{f}</span>
                    </label>
                  ))}
                </div>

                <button className="w-full bg-[#B9915B] text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#a6804d] transition-all shadow-lg shadow-[#B9915B]/20">
                  Sonuçları Uygula
                </button>
                <button className="w-full text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors">
                  Filtreleri Temizle
                </button>
              </div>
            </div>
          </aside>

          {/* Listing Grid */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {results.map((listing, i) => (
                <PropertyCard key={i} listing={listing as any} />
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-20 flex justify-center space-x-2">
              {[1, 2, 3, 4].map(p => (
                <button key={p} className={cn(
                  "w-10 h-10 flex items-center justify-center text-xs font-bold border transition-all",
                  p === 1 ? "bg-[#0B172A] text-white border-[#0B172A]" : "bg-white text-gray-400 border-gray-100 hover:border-[#B9915B] hover:text-[#B9915B]"
                )}>
                  {p}
                </button>
              ))}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col lg:hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#0B172A] text-white">
              <h3 className="font-serif text-2xl italic">Filtreleme</h3>
              <button onClick={() => setIsFilterOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Reuse Desktop Filters logic here in real implementation */}
              <p className="text-gray-400 italic">Gelişmiş filtreleme seçenekleri...</p>
            </div>
            <div className="p-6 border-t border-gray-100">
              <button className="w-full bg-[#B9915B] text-white py-4 font-bold uppercase tracking-widest text-xs">
                Sonuçları Filtrele
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ListingListPage;
