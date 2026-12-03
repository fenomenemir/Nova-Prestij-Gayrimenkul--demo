import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, BedDouble, Square, Calendar, Heart, Share2, 
  ArrowRightLeft, Printer, Download, MessageCircle, 
  Check, Phone, Mail, Clock, ShieldCheck, ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatPrice, cn } from '@/src/lib/utils';

const ListingDetailPage = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  // Mock Data
  const listing = {
    id: id || 'L-MOCK',
    title: 'Bebek’te Deniz Manzaralı Ultra Lüks Penthouse',
    type: 'sale',
    category: 'residential',
    propertyType: 'Penthouse',
    price: 45000000,
    currency: 'TRY',
    location: { 
      city: 'İstanbul', 
      district: 'Beşiktaş', 
      neighborhood: 'Bebek', 
      address: 'Bebek Mah. Cevdetpaşa Cad. No:140' 
    },
    features: { 
      roomCount: '4+1', 
      grossArea: 320, 
      netArea: 280, 
      buildingAge: 'Sıfır Bina', 
      floor: '12', 
      totalFloors: '12', 
      heating: 'Yerden Isıtma', 
      bathrooms: 3, 
      balcony: true, 
      furnished: false, 
      parking: true, 
      inSite: true, 
      suitableForCredit: true 
    },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687940-4e524cb35a3a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=1200'
    ],
    agent: {
      name: 'Can Polat',
      title: 'Lüks Konut Uzmanı',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
      phone: '+90 555 123 45 67'
    },
    description: `Bebek'in en prestijli noktasında, Boğaz'ın eşsiz maviliğine hakim olan bu penthouse, modern lüksün tüm imkanlarını sunuyor. 

    320 m² brüt kullanım alanına sahip olan dairemiz, özel mimari tasarımı, akıllı ev sistemi ve birinci sınıf malzeme kalitesiyle öne çıkıyor. Geniş teras alanı, deniz manzaralı ebeveyn yatak odası ve 24 saat güvenlikli site içerisinde yer alması ayrıcalıklı bir yaşam vadediyor.`,
    technicalDetails: [
      { label: 'Brüt Metrekare', value: '320 m²' },
      { label: 'Net Metrekare', value: '280 m²' },
      { label: 'Oda Sayısı', value: '4+1' },
      { label: 'Bina Yaşı', value: 'Sıfır' },
      { label: 'Bulunduğu Kat', value: '12' },
      { label: 'Kat Sayısı', value: '12' },
      { label: 'Isıtma', value: 'Yerden Isıtma' },
      { label: 'Banyo Sayısı', value: '3' },
      { label: 'Balkon', value: 'Var (Teras)' },
      { label: 'Otopark', value: 'Var (Kapalı)' },
      { label: 'Aidat', value: '2.500 TL' },
      { label: 'Tapu Durumu', value: 'Kat Mülkiyeti' }
    ],
    amenities: [
      'Akıllı Ev Sistemi', 'Deniz Manzarası', 'Teras', 'Giyinme Odası', 
      'Ebeveyn Banyosu', 'Çamaşır Odası', 'Jeneratör', 'Su Deposu', 
      'Hidrofor', 'Asansör', 'Kapalı Otopark', '7/24 Güvenlik'
    ]
  };

  return (
    <div className="bg-[#F6F3ED] min-h-screen pt-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400">
        <Link to="/" className="hover:text-[#B9915B]">Ana Sayfa</Link>
        <ChevronRight size={10} />
        <Link to="/ilanlar" className="hover:text-[#B9915B]">Satılık</Link>
        <ChevronRight size={10} />
        <Link to="/ilanlar" className="hover:text-[#B9915B]">Daire</Link>
        <ChevronRight size={10} />
        <span className="text-[#0B172A] font-bold">{listing.title}</span>
      </div>

      {/* Hero Gallery */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-4 gap-4 h-[500px] mb-12">
        <div className="lg:col-span-3 relative group overflow-hidden">
          <img 
            src={listing.images[activeImage]} 
            className="w-full h-full object-cover" 
            alt="Main Property"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
        </div>
        <div className="hidden lg:grid grid-rows-4 gap-4">
          {listing.images.map((img, i) => (
            <button 
              key={i} 
              onClick={() => setActiveImage(i)}
              className={cn(
                "relative h-full overflow-hidden border-2 transition-all",
                activeImage === i ? "border-[#B9915B]" : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} referrerPolicy="no-referrer" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-12 pb-24">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Header Info */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-8">
            <div className="space-y-4">
              <span className="bg-[#0B172A] text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
                {listing.type === 'sale' ? 'Satılık' : 'Kiralık'}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-[#0B172A]">{listing.title}</h1>
              <div className="flex items-center text-gray-400 text-sm">
                <MapPin size={16} className="mr-2 text-[#B9915B]" />
                {listing.location.neighborhood}, {listing.location.district}, {listing.location.city}
              </div>
            </div>
            <div className="mt-6 md:mt-0 text-right">
              <div className="text-3xl font-serif text-[#B9915B] font-bold mb-1">
                {formatPrice(listing.price, listing.currency)}
              </div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">İlan No: {listing.id}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: BedDouble, label: 'Oda', value: listing.features.roomCount },
              { icon: Square, label: 'Net Alan', value: `${listing.features.netArea} m²` },
              { icon: Calendar, label: 'Bina Yaşı', value: listing.features.buildingAge },
              { icon: ShieldCheck, label: 'Krediye Uygun', value: listing.features.suitableForCredit ? 'Evet' : 'Hayır' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 border border-gray-100 flex flex-col items-center text-center">
                <stat.icon size={24} className="text-[#B9915B] mb-3" />
                <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{stat.label}</span>
                <span className="text-[#0B172A] font-bold">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-white p-8 md:p-12 border border-gray-100">
            <h3 className="font-serif text-2xl text-[#0B172A] mb-8 pb-4 border-b border-[#B9915B] inline-block">İlan Açıklaması</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
              {listing.description}
            </p>
          </div>

          {/* Technical Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 border border-gray-100">
              <h3 className="font-serif text-xl text-[#0B172A] mb-6">Teknik Detaylar</h3>
              <div className="space-y-4">
                {listing.technicalDetails.map((detail, i) => (
                  <div key={i} className="flex justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                    <span className="text-gray-400">{detail.label}</span>
                    <span className="text-[#0B172A] font-medium">{detail.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 border border-gray-100">
              <h3 className="font-serif text-xl text-[#0B172A] mb-6">Özellikler</h3>
              <div className="grid grid-cols-1 gap-y-3">
                {listing.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center text-sm text-gray-600">
                    <Check size={14} className="text-[#B9915B] mr-3 shrink-0" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Action Bar */}
          <div className="flex grid grid-cols-4 gap-2">
            <button className="p-4 bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors shadow-sm">
              <Heart size={20} />
            </button>
            <button className="p-4 bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#B9915B] transition-colors shadow-sm">
              <Share2 size={20} />
            </button>
            <button className="p-4 bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#B9915B] transition-colors shadow-sm">
              <Printer size={20} />
            </button>
            <button className="p-4 bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#B9915B] transition-colors shadow-sm">
              <Download size={20} />
            </button>
          </div>

          {/* Agent Card */}
          <div className="bg-[#0B172A] text-white p-8 shadow-2xl">
            <div className="flex items-center space-x-4 mb-8">
              <img src={listing.agent.photo} className="w-16 h-16 rounded-full object-cover border-2 border-[#B9915B]" alt={listing.agent.name} referrerPolicy="no-referrer" />
              <div>
                <h4 className="text-lg font-serif">{listing.agent.name}</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B9915B]">{listing.agent.title}</p>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-[#B9915B] text-white py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-[#a6804d] transition-all">
                <MessageCircle size={18} />
                <span>WhatsApp’tan Sor</span>
              </button>
              <button className="w-full bg-white text-[#0B172A] py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 hover:bg-gray-100 transition-all">
                <Phone size={18} />
                <span>Hemen Ara</span>
              </button>
            </div>
          </div>

          {/* Appointment Form */}
          <div className="bg-white p-8 border border-gray-100">
            <h4 className="font-serif text-xl text-[#0B172A] mb-6">Randevu Oluştur</h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Tarih</label>
                <input type="date" className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Saat</label>
                <select className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]">
                  <option>Seçiniz</option>
                  <option>10:00</option>
                  <option>14:00</option>
                  <option>17:00</option>
                </select>
              </div>
              <input type="text" placeholder="Ad Soyad" className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              <input type="tel" placeholder="Telefon" className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              <button className="w-full bg-[#0B172A] text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#18202B] transition-all">
                Randevu Gönder
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ListingDetailPage;
