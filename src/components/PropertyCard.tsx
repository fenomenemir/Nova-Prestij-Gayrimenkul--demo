import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Square, Calendar, Heart, ArrowRightLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Listing } from '@/src/types';
import { formatPrice, cn } from '@/src/lib/utils';

interface PropertyCardProps {
  listing: Listing;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ listing }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -8,
        scale: 1.02
      }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }}
      className="group bg-white border border-gray-100 cursor-pointer overflow-hidden shadow-sm hover:shadow-xl hover:border-orange-500/30 transition-all"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={listing.images[0] || 'https://picsum.photos/seed/realestate/800/600'}
          alt={listing.title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          <span className={cn(
            "px-2 py-1 text-[9px] font-bold uppercase text-white",
            listing.type === 'sale' ? "bg-orange-500" : "bg-[#2D3436]"
          )}>
            {listing.type === 'sale' ? 'Satılık' : 'Kiralık'}
          </span>
          {listing.isFeatured && (
            <span className="px-2 py-1 text-[9px] font-bold uppercase text-white bg-amber-500">
              Öne Çıkan
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1 gap-2">
          <Link to={`/ilan/${listing.id}`} className="grow min-w-0">
            <h3 className="text-sm font-bold truncate group-hover:text-orange-600 transition-colors">
              {listing.title}
            </h3>
          </Link>
          <span className="text-orange-500 font-bold text-sm whitespace-nowrap">
            {formatPrice(listing.price, listing.currency)}
            {listing.type === 'rent' && <span className="text-[10px] font-medium ml-1">/ Ay</span>}
          </span>
        </div>
        
        <p className="text-[10px] text-gray-500 mb-3">
          {listing.location?.district || 'Belirtilmemiş'} / {listing.location?.city || 'Belirtilmemiş'}
        </p>

        {/* Features Row */}
        <div className="flex gap-4 text-[10px] text-gray-400 font-medium border-t border-gray-50 pt-3">
          <div className="flex items-center gap-1">
            <BedDouble size={12} className="opacity-60" />
            <span>{listing.features?.roomCount || '-'}</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={12} className="opacity-60" />
            <span>{listing.features?.grossArea || '-'} m²</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={12} className="opacity-60" />
            <span>{listing.features?.buildingAge || '-'}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <Link 
            to={`/ilan/${listing.id}`} 
            className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#0B172A] flex items-center hover:text-[#B9915B] transition-colors"
          >
            Detaylı İncele <span className="ml-1">→</span>
          </Link>
          <div className="flex gap-2">
            <button className="text-gray-300 hover:text-red-500 transition-colors">
              <Heart size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
