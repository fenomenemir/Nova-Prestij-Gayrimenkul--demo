import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

const AppointmentModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-lg max-w-md w-full relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black">
          <X />
        </button>
        <h3 className="text-xl font-bold mb-6">Randevu Talebi</h3>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Randevu talebiniz alındı!'); }}>
          <input type="text" placeholder="Ad Soyad" className="w-full p-3 border rounded" required />
          <input type="tel" placeholder="Telefon" className="w-full p-3 border rounded" required />
          <input type="date" className="w-full p-3 border rounded" required />
          <button className="w-full bg-orange-500 text-white py-3 font-bold rounded">Randevu Oluştur</button>
        </form>
      </motion.div>
    </div>
  );
};

export default AppointmentModal;
