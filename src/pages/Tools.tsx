import React, { useState, useEffect } from 'react';
import { Calculator, FileText, PieChart, Info, Landmark, CheckCircle2 } from 'lucide-react';
import { cn, formatPrice } from '@/src/lib/utils';

const ToolsPage = () => {
  const [activeTab, setActiveTab] = useState<'loan' | 'valuation'>('loan');

  return (
    <div className="bg-[#F6F3ED] min-h-screen pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-16">
          <div className="bg-white p-1 shadow-sm flex rounded-full border border-gray-100">
            <button
              onClick={() => setActiveTab('loan')}
              className={cn(
                "px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === 'loan' ? "bg-[#0B172A] text-white shadow-lg" : "text-gray-400 hover:text-[#0B172A]"
              )}
            >
              Kredi Hesapla
            </button>
            <button
              onClick={() => setActiveTab('valuation')}
              className={cn(
                "px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === 'valuation' ? "bg-[#0B172A] text-white shadow-lg" : "text-gray-400 hover:text-[#0B172A]"
              )}
            >
              Ücretsiz Değerleme
            </button>
          </div>
        </div>

        {activeTab === 'loan' ? <LoanCalculator /> : <ValuationForm />}
      </div>
    </div>
  );
};

const LoanCalculator = () => {
  const [price, setPrice] = useState(1000000);
  const [downpayment, setDownpayment] = useState(200000);
  const [rate, setRate] = useState(1.5);
  const [term, setTerm] = useState(120);

  const [results, setResults] = useState({
    monthly: 0,
    totalInterest: 0,
    totalPayment: 0
  });

  useEffect(() => {
    const loanAmount = price - downpayment;
    const monthlyRate = rate / 100;
    const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
    const totalPayment = monthlyPayment * term;
    const totalInterest = totalPayment - loanAmount;

    setResults({
      monthly: isNaN(monthlyPayment) ? 0 : monthlyPayment,
      totalInterest: isNaN(totalInterest) ? 0 : totalInterest,
      totalPayment: isNaN(totalPayment) ? 0 : totalPayment
    });
  }, [price, downpayment, rate, term]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 md:p-12 border border-gray-100 shadow-2xl">
      <div className="space-y-8">
        <h3 className="text-2xl font-serif text-[#0B172A] flex items-center">
          <Landmark className="mr-3 text-[#B9915B]" size={28} /> Konut Kredisi Hesabı
        </h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest flex justify-between">
              <span>Mülk Fiyatı</span>
              <span className="text-[#0B172A]">{formatPrice(price)}</span>
            </label>
            <input type="range" min="100000" max="50000000" step="50000" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-[#B9915B]" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest flex justify-between">
              <span>Peşinat</span>
              <span className="text-[#0B172A]">{formatPrice(downpayment)}</span>
            </label>
            <input type="range" min="0" max={price * 0.9} step="10000" value={downpayment} onChange={(e) => setDownpayment(Number(e.target.value))} className="w-full accent-[#B9915B]" />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Aylık Faiz (%)</label>
              <input type="number" step="0.01" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Vade (Ay)</label>
              <input type="number" value={term} onChange={(e) => setTerm(Number(e.target.value))} className="w-full bg-gray-50 border-none p-3 text-sm focus:ring-1 focus:ring-[#B9915B]" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0B172A] p-10 text-white flex flex-col justify-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#B9915B]/10 rounded-full -mr-16 -mt-16" />
        
        <div>
          <p className="text-[10px] uppercase font-bold text-[#B9915B] tracking-[0.2em] mb-2">Aylık Taksit</p>
          <p className="text-4xl font-serif">{formatPrice(results.monthly)}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-[0.1em] mb-1">Toplam Geri Ödeme</p>
            <p className="text-lg font-serif">{formatPrice(results.totalPayment)}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-[0.1em] mb-1">Toplam Faiz</p>
            <p className="text-lg font-serif">{formatPrice(results.totalInterest)}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3 text-white/40 text-[10px] leading-relaxed">
          <Info size={14} className="shrink-0 mt-0.5" />
          <p>Sonuçlar bilgilendirme amaçlıdır. Güncel oranlar ve banka masrafları dahil değildir.</p>
        </div>
      </div>
    </div>
  );
};

const ValuationForm = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="bg-white p-8 md:p-16 border border-gray-100 shadow-2xl">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif text-[#0B172A] mb-4 italic">Mülkünüz Ne Kadar Ediyor?</h3>
          <p className="text-sm text-gray-400">Detaylı bilgi verin, uzmanlarımız 24 saat içinde size özel ekspertiz raporu sunsun.</p>
        </div>

        {step === 1 ? (
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Emlak Tipi</label>
                <select className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]">
                  <option>Daire</option>
                  <option>Villa</option>
                  <option>Ticari</option>
                  <option>Arsa</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Bölge (İstanbul)</label>
                <input type="text" placeholder="İlçe / Mahalle" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Brüt m²</label>
                <input type="number" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Oda Sayısı</label>
                <input type="text" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
              <div className="space-y-2 md:col-span-1 col-span-2">
                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Bina Yaşı</label>
                <input type="number" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">İletişim Bilgileri</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Ad Soyad" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
                <input type="tel" placeholder="Telefon" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
              </div>
            </div>
            <button className="w-full bg-[#0B172A] text-white py-5 font-bold uppercase tracking-widest text-xs hover:bg-[#18202B] transition-all">
              Değerleme Talebi Gönder
            </button>
          </form>
        ) : (
          <div className="text-center py-12 space-y-6">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-500">
              <CheckCircle2 size={40} />
            </div>
            <h4 className="text-2xl font-serif text-[#0B172A]">Talebiniz Alındı</h4>
            <p className="text-gray-500 max-w-sm mx-auto">Uzmanlarımız mülkünüzü inceleyip en kısa sürede size geri dönüş yapacaktır.</p>
            <button onClick={() => setStep(1)} className="text-[#B9915B] font-bold text-xs uppercase tracking-widest hover:underline">Yeni Talep Gönder</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolsPage;
