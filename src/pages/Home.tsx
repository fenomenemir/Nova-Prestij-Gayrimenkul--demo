import React from 'react';
import Hero from '@/src/components/Hero';
import PropertyCard from '@/src/components/PropertyCard';
import { motion } from 'motion/react';
import { THEME } from '@/src/types';
import { ArrowRight, Star, CheckCircle2, Users, Building, TrendingUp, Handshake } from 'lucide-react';

import React, { useState } from 'react';
import Hero from '@/src/components/Hero';
import PropertyCard from '@/src/components/PropertyCard';
import AppointmentModal from '@/src/components/AppointmentModal';
import { motion } from 'motion/react';
import { Star, Users, Building, TrendingUp, Handshake } from 'lucide-react';

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const featuredListings = Array.from({ length: 12 }).map((_, i) => ({
    id: `L${i + 1}`,
    title: `${i % 2 === 0 ? 'Lüks' : 'Modern'} Daire - No: ${100 + i}`,
    type: i % 3 === 0 ? 'rent' : 'sale',
    price: 500000 + i * 100000,
    currency: 'TRY',
    images: ['https://picsum.photos/seed/list${i}/800/600'],
  }));

  return (
    <div className="bg-gray-50">
      <Hero />

      {/* Featured Portfolios */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">Güncel İlanlarımız</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredListings.map((listing) => (
            <PropertyCard key={listing.id} listing={listing as any} />
          ))}
        </div>
        <div className="text-center mt-12">
            <button onClick={() => setIsModalOpen(true)} className="bg-orange-500 text-white px-10 py-4 font-bold rounded-full hover:bg-orange-600 transition-all">
                Randevu Oluştur
            </button>
        </div>
      </section>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default HomePage;
