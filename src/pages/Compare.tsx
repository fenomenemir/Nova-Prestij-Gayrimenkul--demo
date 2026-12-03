import React, { useState } from 'react';
import { 
  Building2, MapPin, Ruler, Home, Calendar, 
  Trash2, Plus, ArrowRightLeft, FileText
} from 'lucide-react';
import { motion } from 'motion/react';
import { Listing } from '@/src/types';
import { formatPrice } from '@/src/lib/utils';

const ComparisonPage = () => {
  const [comparedListings, setComparedListings] = useState<Listing[]>([]);

  const specs = [
    { label: 'Fiyat', key: 'price', format: (v: any, l: any) => formatPrice(v, l.currency) },
    { label: 'Konum', key: 'location', format: (v: any) => `${v.district}, ${v.city}` },
    { label: 'Oda Sayısı', key: 'features.roomCount' },
    { label: 'Metrekare (Brüt)', key: 'features.grossArea', format: (v: any) => `${v} m²` },
    { label: 'Bina Yaşı', key: 'features.buildingAge' },
    { label: 'Bulunduğu Kat', key: 'features.floor' },
    { label: 'Isıtma', key: 'features.heating' },
    { label: 'Otopark', key: 'features.parking', format: (v: any) => v ? 'Var' : 'Yok' },
    { label: 'Krediye Uygunluk', key: 'features.suitableForCredit', format: (v: any) => v ? 'Evet' : 'Hayır' },
  ];

  const getNestedValue = (obj: any, path: string) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  };

  return (
    <div className="bg-[#F6F3ED] min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-[#B9915B] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Analiz & Karşılaştırma</span>
          <h1 className="text-3xl md:text-5xl font-serif text-[#0B172A]">İlanları Karşılaştırın</h1>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Seçtiğiniz mülkleri teknik detayları, fiyatları ve özellikleri bakımından yan yana inceleyerek doğru kararı verin.</p>
        </div>

        {comparedListings.length === 0 ? (
          <div className="bg-white p-20 border border-gray-100 text-center space-y-6">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
              <ArrowRightLeft size={40} />
            </div>
            <h3 className="text-xl font-serif text-[#0B172A]">Henüz İlan Seçilmedi</h3>
            <p className="text-sm text-gray-400">İlan listesinden veya detay sayfasından karşılaştırmak istediğiniz ilanları ekleyebilirsiniz.</p>
            <button className="bg-[#0B172A] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#18202B] transition-all">
              İlanları İncele
            </button>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 shadow-sm overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="p-8 w-1/4"></th>
                  {comparedListings.map((listing) => (
                    <th key={listing.id} className="p-8 w-1/4 group relative">
                      <button className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <div className="aspect-[4/3] bg-gray-100 mb-6 overflow-hidden">
                        <img src={listing.images[0]} className="w-full h-full object-cover" alt={listing.title} referrerPolicy="no-referrer" />
                      </div>
                      <h4 className="text-left text-sm font-serif text-[#0B172A] line-clamp-2">{listing.title}</h4>
                    </th>
                  ))}
                  {comparedListings.length < 4 && (
                    <th className="p-8 w-1/4 border-l border-gray-50 bg-gray-50/30">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="w-12 h-12 border-2 border-dashed border-gray-200 rounded-full flex items-center justify-center text-gray-300">
                          <Plus size={24} />
                        </div>
                        <span className="text-[10px] uppercase font-bold text-gray-400">Yeni Ekle</span>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {specs.map((spec, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="p-8 text-[10px] uppercase font-bold text-[#B9915B] tracking-widest">{spec.label}</td>
                    {comparedListings.map((listing) => (
                      <td key={listing.id} className="p-8 text-sm text-[#0B172A]">
                        {spec.format 
                          ? spec.format(getNestedValue(listing, spec.key), listing) 
                          : getNestedValue(listing, spec.key) || '-'}
                      </td>
                    ))}
                    {comparedListings.length < 4 && <td className="p-8 bg-gray-50/10 border-l border-gray-50"></td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonPage;
