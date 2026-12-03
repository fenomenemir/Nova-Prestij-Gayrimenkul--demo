import React, { useState } from 'react';
import { 
  LayoutDashboard, Building2, Users2, CalendarDays, 
  MessageSquare, Settings, LogOut, Plus, Search, 
  MoreVertical, Eye, Edit, Trash2, TrendingUp,
  UserPlus, FileText, CheckCircle, ArrowLeft,
  X, Camera, Save, MapPin, Info, Home,
  ArrowUpRight, MousePointer2, Briefcase, Bell
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Listing, ListingType, ListingCategory } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';

const chartData = [
  { name: 'Pzt', sales: 4000, leads: 2400 },
  { name: 'Sal', sales: 3000, leads: 1398 },
  { name: 'Çar', sales: 2000, leads: 9800 },
  { name: 'Per', sales: 2780, leads: 3908 },
  { name: 'Cum', sales: 1890, leads: 4800 },
  { name: 'Cmt', sales: 2390, leads: 3800 },
  { name: 'Paz', sales: 3490, leads: 4300 },
];

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Realistic Demo Data
  const mockListings = [
    { id: 'NP101', title: 'Boğaz Manzaralı Modern Daire', type: 'sale', category: 'residential', price: 42500000, district: 'Sarıyer', status: 'active', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=400' },
    { id: 'NP102', title: 'Bahçeşehir Lüks Villa', type: 'rent', category: 'residential', price: 85000, district: 'Başakşehir', status: 'active', image: 'https://images.unsplash.com/photo-1600607687940-c52af0843990?auto=format&fit=crop&q=80&w=400' },
    { id: 'NP103', title: 'Levent Ticari Ofis Katı', type: 'sale', category: 'commercial', price: 12400000, district: 'Beşiktaş', status: 'active', image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=400' },
    { id: 'NP104', title: 'Kandilli Tarihi Köşk', type: 'sale', category: 'residential', price: 115000000, district: 'Üsküdar', status: 'sold', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=400' },
    { id: 'NP105', title: 'Ataşehir Rezidans Daire', type: 'sale', category: 'residential', price: 7200000, district: 'Ataşehir', status: 'active', image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=400' }
  ];

  const mockLeads = [
    { id: 'L1', name: 'Emre Yıldız', email: 'emre@example.com', phone: '0532 555 0123', type: 'Değerleme', status: 'new', date: '10 dakika önce' },
    { id: 'L2', name: 'Selin Ak', email: 'selin@example.com', phone: '0544 333 4455', type: 'İlan Bilgisi', status: 'contacted', date: '1 saat önce' },
    { id: 'L3', name: 'Burak Can', email: 'burak@example.com', phone: '0533 222 1122', type: 'Randevu Talebi', status: 'new', date: '3 saat önce' },
    { id: 'L4', name: 'Zeynep Yılmaz', email: 'zeynep@example.com', phone: '0555 111 2233', type: 'Portföy Sorumlusu', status: 'converted', date: '1 gün önce' },
    { id: 'L5', name: 'Murat Aydın', email: 'murat@example.com', phone: '0541 444 5566', type: 'Kiralama', status: 'lost', date: '2 gün önce' }
  ];

  const mockAppointments = [
    { id: 'A1', time: '14:00', date: '28.08.2026', customer: 'Ayşe Demir', property: 'Boğaz Manzaralı Modern Daire', agent: 'Can Polat', status: 'confirmed' },
    { id: 'A2', time: '16:30', date: '28.08.2026', customer: 'Murat Kara', property: 'Kandilli Tarihi Köşk', agent: 'Selin Tan', status: 'pending' },
    { id: 'A3', time: '11:00', date: '29.08.2026', customer: 'Deniz Işık', property: 'Bahçeşehir Lüks Villa', agent: 'Ahmet Yılmaz', status: 'confirmed' }
  ];

  const mockAgents = [
    { name: 'Can Polat', role: 'Kıdemli Gayrimenkul Danışmanı', sales: 42, photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100' },
    { name: 'Selin Tan', role: 'Lüks Konut Uzmanı', sales: 28, photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100' },
    { name: 'Ahmet Yılmaz', role: 'Ticari Gayrimenkul Danışmanı', sales: 15, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100' }
  ];

  const [formData, setFormData] = useState<Partial<Listing>>({
    type: 'sale',
    category: 'residential',
    currency: 'TRY',
    status: 'active',
    location: { city: 'İstanbul', district: '', neighborhood: '', address: '' },
    features: {
      grossArea: 0,
      netArea: 0,
      roomCount: '',
      buildingAge: '',
      floor: '',
      totalFloors: '',
      heating: '',
      bathrooms: 1,
      balcony: false,
      furnished: false,
      parking: false,
      inSite: false,
      suitableForCredit: true
    },
    images: []
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      location: { ...prev.location!, [field]: value }
    }));
  };

  const handleFeatureChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      features: { ...prev.features!, [field]: value }
    }));
  };

  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saving Listing:', formData);
    // Real implementation would use addDoc(collection(db, 'listings'), formData)
    alert('İlan başarıyla kaydedildi! (Simüle edildi)');
    setShowForm(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0B172A] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white p-12 shadow-2xl">
          <div className="text-center mb-10">
            <span className="text-[#B9915B] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Yönetim Paneli</span>
            <h1 className="text-3xl font-serif text-[#0B172A]">Demo Emlak & Gayrimenkul Giriş</h1>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">E-posta</label>
              <input type="email" defaultValue="admin@demoemlakgayrimenkul.com" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Şifre</label>
              <input type="password" defaultValue="admin123" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
            </div>
            <button className="w-full bg-[#B9915B] text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-[#a6804d] transition-all">
              Giriş Yap
            </button>
          </form>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'listings', icon: Building2, label: 'İlan Yönetimi' },
    { id: 'leads', icon: MessageSquare, label: 'Talepler & CRM' },
    { id: 'appointments', icon: CalendarDays, label: 'Randevular' },
    { id: 'agents', icon: Users2, label: 'Danışmanlar' },
    { id: 'settings', icon: Settings, label: 'Site Ayarları' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Header & Navigation */}
      <header className="bg-[#0B172A] text-white shrink-0">
        <div className="h-20 px-12 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center space-x-12">
            <div className="flex flex-col">
              <span className="text-xl font-serif tracking-widest font-bold">DEMO EMLAK & GAYRİMENKUL</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B9915B]">YÖNETİM</span>
            </div>
            
            <nav className="hidden xl:flex items-center space-x-3 relative p-1.5 bg-black/20 rounded-2xl border border-white/10 backdrop-blur-md">
              {menuItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  whileHover={{ 
                    scale: 1.05, 
                    translateY: -4,
                    rotateX: 12,
                    rotateY: -5,
                    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.3)"
                  }}
                  whileTap={{ scale: 0.95, translateY: 0 }}
                  className={cn(
                    "relative flex items-center space-x-2 px-6 py-3.5 transition-all text-[11px] uppercase tracking-[0.2em] font-bold rounded-xl group preserve-3d",
                    activeTab === item.id 
                      ? "text-white" 
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  {activeTab === item.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-br from-[#B9915B] via-[#D4AF37] to-[#B9915B] shadow-[0_8px_20px_rgba(185,145,91,0.5)] border border-white/20 rounded-xl"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
                    </motion.div>
                  )}
                  <span className="relative z-10 flex items-center space-x-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                      activeTab === item.id ? "bg-white/20 shadow-inner rotate-[-5deg]" : "bg-white/5 group-hover:bg-white/10 group-hover:rotate-12"
                    )}>
                      <item.icon size={18} className={cn(
                        "transition-all duration-500", 
                        activeTab === item.id ? "scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]" : "opacity-70 group-hover:opacity-100"
                      )} />
                    </div>
                    <span className={cn(activeTab === item.id && "drop-shadow-md")}>{item.label}</span>
                  </span>
                </motion.button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 border-r border-white/10 pr-6 mr-6">
              <div className="text-right">
                <p className="text-sm font-bold text-white">Can Polat</p>
                <p className="text-[10px] uppercase text-[#B9915B] tracking-widest">Süper Admin</p>
              </div>
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100" className="w-10 h-10 rounded-full object-cover border border-[#B9915B]/30" alt="Admin" referrerPolicy="no-referrer" />
            </div>
            <button onClick={() => setIsLoggedIn(false)} className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-all text-[10px] uppercase font-bold tracking-widest group">
              <LogOut size={16} className="group-hover:rotate-12 transition-transform" />
              <span>Çıkış</span>
            </button>
          </div>
        </div>
        
        {/* Secondary Sub-nav for mobile or overflow if needed */}
        <div className="xl:hidden h-20 bg-[#18202B] px-12 flex items-center overflow-x-auto no-scrollbar space-x-4 border-b border-white/5">
          {menuItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "flex items-center space-x-3 px-6 py-3 transition-all text-[10px] uppercase tracking-widest font-bold whitespace-nowrap rounded-xl border",
                activeTab === item.id 
                  ? "bg-[#B9915B] border-[#B9915B] text-white shadow-[0_8px_16px_rgba(185,145,91,0.3)]" 
                  : "bg-white/5 border-white/5 text-gray-400 hover:text-white"
              )}
            >
              <item.icon size={16} className={cn("transition-transform", activeTab === item.id && "scale-110 rotate-[-10deg]")} />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Section Title Header */}
        <div className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-12 shrink-0">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-serif italic text-[#0B172A]">{menuItems.find(m => m.id === activeTab)?.label}</h2>
            <div className="w-12 h-px bg-[#B9915B]"></div>
          </div>
          <div className="relative hidden md:block">
            <input type="text" placeholder="Portföy, talep veya isim ara..." className="bg-gray-50 border-none pl-10 pr-4 py-2 text-xs rounded-sm w-72 focus:ring-1 focus:ring-[#B9915B]" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, rotateX: -5 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -20, rotateX: 5 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="perspective-[1000px]"
            >
              {activeTab === 'dashboard' && (
                <div className="space-y-12 pb-12 relative">
                  {/* Welcome Section */}
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div>
                      <h3 className="text-3xl font-serif italic text-[#0B172A]">Hoş Geldin, Can Polat</h3>
                      <p className="text-gray-400 text-sm mt-1">Bugün portföyünde <span className="text-[#B9915B] font-bold">4 yeni gelişme</span> var.</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Sistem Çevrimiçi</span>
                      </div>
                      <button className="bg-[#B9915B] text-white p-3 rounded-xl shadow-[0_8px_16px_rgba(185,145,91,0.3)] hover:scale-105 transition-transform">
                        <Bell size={20} />
                      </button>
                    </div>
                  </motion.div>

                  {/* Decorative Elements */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
                    <motion.div 
                      animate={{ 
                        y: [0, -20, 0],
                        rotate: [0, 10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-20 right-10 w-64 h-64 bg-[#B9915B]/5 rounded-full blur-3xl"
                    />
                    <motion.div 
                      animate={{ 
                        y: [0, 30, 0],
                        rotate: [0, -15, 0],
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="absolute bottom-40 left-10 w-96 h-96 bg-[#0B172A]/5 rounded-full blur-3xl"
                    />
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                      { label: 'Aktif İlanlar', value: mockListings.length, icon: Building2, color: 'text-[#B9915B]', trend: '+5%' },
                      { label: 'Yeni Talepler', value: mockLeads.filter(l => l.status === 'new').length, icon: MessageSquare, color: 'text-amber-500', trend: '+12%' },
                      { label: 'Bu Ay Satış', value: '14', icon: TrendingUp, color: 'text-green-500', trend: '+2%' },
                      { label: 'Randevular', value: mockAppointments.length, icon: CalendarDays, color: 'text-blue-500', trend: 'Sabit' }
                    ].map((stat, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ 
                          scale: 1.05, 
                          translateY: -10,
                          boxShadow: "0 30px 60px -12px rgba(0,0,0,0.25), 0 18px 36px -18px rgba(0,0,0,0.3)"
                        }}
                        transition={{ 
                          delay: i * 0.1,
                          type: "spring",
                          stiffness: 260,
                          damping: 20
                        }}
                        className="bg-white p-8 border border-gray-100 shadow-sm flex flex-col justify-between group hover:border-[#B9915B]/40 transition-all cursor-default relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#F6F3ED] rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                        
                        <div className="relative z-10 flex justify-between items-start mb-6">
                          <div>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">{stat.label}</p>
                            <p className="text-4xl font-serif italic text-[#0B172A]">{stat.value}</p>
                          </div>
                          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-6 shadow-md border border-gray-50">
                            <stat.icon className={cn(stat.color, "drop-shadow-sm")} size={28} />
                          </div>
                        </div>
                        
                        <div className="relative z-10 flex items-center space-x-2">
                          <div className={cn(
                            "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tighter",
                            stat.trend.startsWith('+') ? "bg-green-50 text-green-600" : "bg-gray-50 text-gray-400"
                          )}>
                            {stat.trend}
                          </div>
                          <span className="text-[10px] text-gray-300 font-medium">Geçen Aya Göre</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Charts & Actions Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-12">
                      {/* Performance Chart */}
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-8 border border-gray-100 shadow-sm relative overflow-hidden"
                      >
                        <div className="flex items-center justify-between mb-8">
                          <div>
                            <h3 className="font-serif text-xl italic text-[#0B172A]">Haftalık Performans</h3>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mt-1">Satış ve Talep Analizi</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-[#B9915B]" />
                              <span className="text-[10px] font-bold text-gray-400 uppercase">Satışlar</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 rounded-full bg-[#0B172A]" />
                              <span className="text-[10px] font-bold text-gray-400 uppercase">Talepler</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="h-[300px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                              <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#B9915B" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#B9915B" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#0B172A" stopOpacity={0.1}/>
                                  <stop offset="95%" stopColor="#0B172A" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                              <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fontSize: 10, fontWeight: 600, fill: '#9ca3af' }}
                                dy={10}
                              />
                              <YAxis hide />
                              <Tooltip 
                                contentStyle={{ 
                                  backgroundColor: '#fff', 
                                  border: 'none', 
                                  borderRadius: '12px',
                                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                                  fontSize: '12px'
                                }} 
                              />
                              <Area type="monotone" dataKey="sales" stroke="#B9915B" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                              <Area type="monotone" dataKey="leads" stroke="#0B172A" strokeWidth={3} fillOpacity={1} fill="url(#colorLeads)" />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </motion.div>

                      {/* Lists Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-white border border-gray-100 shadow-sm">
                          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-serif text-lg italic">Son Gelen Talepler</h3>
                            <button onClick={() => setActiveTab('leads')} className="text-[10px] font-bold text-[#B9915B] uppercase tracking-widest hover:underline">Hepsini Gör</button>
                          </div>
                          <div className="divide-y divide-gray-50">
                            {mockLeads.slice(0, 3).map((lead, i) => (
                              <motion.div 
                                key={i} 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className="w-10 h-10 bg-[#F6F3ED] rounded-full flex items-center justify-center text-[#B9915B]">
                                    <UserPlus size={18} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-bold text-[#0B172A]">{lead.name}</p>
                                    <p className="text-xs text-gray-400">{lead.type}</p>
                                  </div>
                                </div>
                                <span className="text-[10px] text-gray-300 italic">{lead.date}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-white border border-gray-100 shadow-sm">
                          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-serif text-lg italic">Günün Ajandası</h3>
                            <button onClick={() => setActiveTab('appointments')} className="text-[10px] font-bold text-[#B9915B] uppercase tracking-widest hover:underline">Takvimi Aç</button>
                          </div>
                          <div className="divide-y divide-gray-50">
                            {mockAppointments.slice(0, 3).map((app, i) => (
                              <motion.div 
                                key={i} 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                              >
                                <div className="flex items-center space-x-4">
                                  <div className="text-[#B9915B] font-bold text-sm w-12">{app.time}</div>
                                  <div>
                                    <p className="text-sm font-bold text-[#0B172A]">{app.customer}</p>
                                    <p className="text-[10px] text-gray-400 truncate max-w-[150px]">{app.property}</p>
                                  </div>
                                </div>
                                <span className={cn(
                                  "px-3 py-1 text-[9px] font-bold uppercase rounded-full",
                                  app.status === 'confirmed' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                                )}>
                                  {app.status === 'confirmed' ? 'Onaylı' : 'Beklemede'}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      {/* Quick Actions */}
                      <section className="bg-[#0B172A] p-8 text-white rounded-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#B9915B]/10 rounded-full -mr-16 -mt-16 blur-2xl transition-all group-hover:bg-[#B9915B]/20" />
                        <h4 className="font-serif italic text-xl mb-8 relative z-10">Hızlı İşlemler</h4>
                        <div className="grid grid-cols-2 gap-4 relative z-10">
                          {[
                            { label: 'İlan Ekle', icon: Plus, action: () => { setShowForm(true); setActiveTab('listings'); } },
                            { label: 'Talep Gir', icon: UserPlus },
                            { label: 'Randevu', icon: CalendarDays },
                            { label: 'Rapor Al', icon: FileText },
                            { label: 'Mesajlar', icon: MessageSquare },
                            { label: 'Arama Yap', icon: Bell }
                          ].map((action, i) => (
                            <motion.button
                              key={i}
                              whileHover={{ scale: 1.05, translateY: -2, rotateX: 10 }}
                              className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col items-center justify-center text-center group hover:bg-[#B9915B] hover:border-[#B9915B] transition-all"
                              onClick={action.action}
                            >
                              <action.icon size={20} className="mb-2 text-[#B9915B] group-hover:text-white transition-colors" />
                              <span className="text-[9px] font-bold uppercase tracking-widest">{action.label}</span>
                            </motion.button>
                          ))}
                        </div>
                      </section>

                      {/* Live Activity Feed */}
                      <section className="bg-white p-8 border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                          <h4 className="font-serif italic text-lg text-[#0B172A]">Canlı Akış</h4>
                          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        </div>
                        <div className="space-y-8">
                          {[
                            { user: 'Ahmet Y.', action: 'yeni ilan ekledi', time: '2 dk önce', icon: Plus, color: 'bg-green-50 text-green-600' },
                            { user: 'Zeynep K.', action: 'randevu güncelledi', time: '15 dk önce', icon: CalendarDays, color: 'bg-blue-50 text-blue-600' },
                            { user: 'Sistem', action: 'haftalık rapor hazır', time: '1 saat önce', icon: FileText, color: 'bg-[#F6F3ED] text-[#B9915B]' },
                            { user: 'Can P.', action: 'teklif gönderdi', time: '3 saat önce', icon: ArrowUpRight, color: 'bg-amber-50 text-amber-600' }
                          ].map((item, i) => (
                            <div key={i} className="flex items-start space-x-4 relative">
                              {i !== 3 && <div className="absolute left-5 top-10 bottom-[-20px] w-px bg-gray-100" />}
                              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", item.color)}>
                                <item.icon size={16} />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-[#0B172A]">{item.user} <span className="font-medium text-gray-400">{item.action}</span></p>
                                <p className="text-[10px] text-gray-300 mt-1 uppercase font-bold">{item.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'leads' && (
                <div className="space-y-8">
              <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Müşteri</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Talep Türü</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">İletişim</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Durum</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockLeads.map(lead => (
                      <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-[#F6F3ED] rounded-full flex items-center justify-center text-[#B9915B] text-xs font-bold">
                              {lead.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#0B172A]">{lead.name}</p>
                              <p className="text-[10px] text-gray-400">{lead.date}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-xs font-medium text-gray-600">{lead.type}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium text-[#0B172A]">{lead.phone}</span>
                            <span className="text-[10px] text-gray-400">{lead.email}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={cn(
                            "px-3 py-1 text-[10px] font-bold uppercase rounded-full",
                            lead.status === 'new' ? "bg-blue-50 text-blue-600" :
                            lead.status === 'contacted' ? "bg-amber-50 text-amber-600" :
                            lead.status === 'converted' ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"
                          )}>
                            {lead.status === 'new' ? 'Yeni' : 
                             lead.status === 'contacted' ? 'Ulaşıldı' : 
                             lead.status === 'converted' ? 'Dönüştü' : 'Kaybedildi'}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-gray-100 rounded-full transition-all"><MessageSquare size={16} /></button>
                            <button className="p-2 text-gray-400 hover:text-[#0B172A] hover:bg-gray-100 rounded-full transition-all"><Edit size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

              {activeTab === 'appointments' && (
                <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {['Bugün', 'Yarın', 'Bu Hafta'].map((period, i) => (
                  <div key={i} className="bg-white p-6 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-2">{period}</span>
                    <span className="text-3xl font-serif italic text-[#0B172A]">{[2, 4, 12][i]} Randevu</span>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Zaman</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Müşteri</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">İlgili Mülk</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Danışman</th>
                      <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockAppointments.map(app => (
                      <tr key={app.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-[#0B172A]">{app.time}</span>
                            <span className="text-[10px] text-gray-400">{app.date}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-sm font-medium text-gray-700">{app.customer}</td>
                        <td className="px-8 py-6 text-xs text-gray-500 italic max-w-xs truncate">{app.property}</td>
                        <td className="px-8 py-6 text-sm font-bold text-[#B9915B]">{app.agent}</td>
                        <td className="px-8 py-6">
                          <span className={cn(
                            "px-3 py-1 text-[10px] font-bold uppercase rounded-full",
                            app.status === 'confirmed' ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"
                          )}>
                            {app.status === 'confirmed' ? 'Onaylandı' : 'Beklemede'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

              {activeTab === 'agents' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockAgents.map((agent, i) => (
                <div key={i} className="bg-white border border-gray-100 shadow-sm p-8 text-center hover:border-[#B9915B]/30 transition-all group">
                  <div className="w-24 h-24 mx-auto mb-6 relative">
                    <img src={agent.photo} className="w-full h-full object-cover rounded-full border-2 border-[#F6F3ED] group-hover:border-[#B9915B] transition-colors" alt={agent.name} referrerPolicy="no-referrer" />
                    <div className="absolute -bottom-2 -right-2 bg-[#B9915B] text-white w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                      {agent.sales}
                    </div>
                  </div>
                  <h4 className="text-lg font-serif italic text-[#0B172A] mb-1">{agent.name}</h4>
                  <p className="text-[10px] uppercase font-bold text-[#B9915B] tracking-widest mb-6">{agent.role}</p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Aktif İlan</p>
                      <p className="text-sm font-bold text-[#0B172A]">12</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Puan</p>
                      <p className="text-sm font-bold text-[#0B172A]">4.9</p>
                    </div>
                  </div>
                  
                  <button className="mt-8 w-full py-3 border border-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-[#0B172A] hover:bg-gray-50 transition-all">
                    Performans Detayı
                  </button>
                </div>
              ))}
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 p-8 flex flex-col items-center justify-center text-center group hover:border-[#B9915B] transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-300 mb-4 group-hover:scale-110 transition-transform">
                  <Plus size={24} />
                </div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest group-hover:text-[#0B172A]">Yeni Danışman Ekle</p>
              </div>
            </div>
          )}

              {activeTab === 'settings' && (
                <div className="max-w-4xl space-y-8">
              <section className="bg-white border border-gray-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                  <Settings size={18} className="text-[#B9915B]" />
                  <h4 className="font-serif italic text-lg">Genel Site Ayarları</h4>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Site Başlığı</label>
                    <input type="text" defaultValue="Demo Emlak & Gayrimenkul" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">İletişim E-posta</label>
                    <input type="email" defaultValue="info@demoemlakgayrimenkul.com" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">WhatsApp Hattı</label>
                    <input type="text" defaultValue="+90 212 555 00 00" className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Dil Seçeneği</label>
                    <select className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]">
                      <option>Türkçe (Varsayılan)</option>
                      <option>İngilizce</option>
                      <option>Arapça</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50">
                  <button className="bg-[#0B172A] text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-[#B9915B] transition-all">
                    Ayarları Kaydet
                  </button>
                </div>
              </section>

              <section className="bg-white border border-gray-100 shadow-sm p-8 space-y-6">
                <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                  <TrendingUp size={18} className="text-[#B9915B]" />
                  <h4 className="font-serif italic text-lg">AI & CRM Entegrasyonu</h4>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#F6F3ED] rounded-sm">
                  <div>
                    <p className="text-sm font-bold text-[#0B172A]">Akıllı Portföy Asistanı</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Gemini 3.7 Flash Aktif</p>
                  </div>
                  <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'listings' && (
            <div className="space-y-8">
              {!showForm ? (
                <>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-4">
                      <button 
                        onClick={() => setShowForm(true)}
                        className="bg-[#0B172A] text-white px-6 py-3 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 shadow-xl shadow-[#0B172A]/10 hover:bg-[#B9915B] transition-all"
                      >
                        <Plus size={16} />
                        <span>Yeni İlan Ekle</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                          <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">İlan Bilgisi</th>
                          <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Kategori</th>
                          <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Fiyat</th>
                          <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">Durum</th>
                          <th className="px-8 py-5 text-[10px] uppercase font-bold text-gray-400 tracking-widest">İşlemler</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {mockListings.map(listing => (
                          <tr key={listing.id} className="hover:bg-gray-50/50 transition-colors group">
                            <td className="px-8 py-6">
                              <div className="flex items-center space-x-4">
                                <div className="w-16 h-12 bg-gray-100 overflow-hidden relative rounded-sm">
                                   <img src={listing.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={listing.title} referrerPolicy="no-referrer" />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-[#0B172A] line-clamp-1">{listing.title}</p>
                                  <p className="text-[10px] text-gray-400 font-mono">ID: #{listing.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-[#0B172A] uppercase">{listing.type === 'sale' ? 'Satılık' : 'Kiralık'}</span>
                                <span className="text-[10px] text-gray-400">{listing.category === 'residential' ? 'Konut' : 'Ticari'}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="text-sm font-bold text-[#B9915B]">
                                {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(listing.price)}
                              </p>
                              <p className="text-[10px] text-gray-400">{listing.district}</p>
                            </td>
                            <td className="px-8 py-6">
                              <span className={cn(
                                "px-3 py-1 text-[10px] font-bold uppercase rounded-full",
                                listing.status === 'active' ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"
                              )}>
                                {listing.status === 'active' ? 'Yayında' : 'Satıldı'}
                              </span>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-400 hover:text-[#0B172A] hover:bg-gray-100 rounded-full transition-all"><Eye size={16} /></button>
                                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-all"><Edit size={16} /></button>
                                <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded-full transition-all"><Trash2 size={16} /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div className="space-y-12">
                  <div className="flex items-center justify-between mb-8">
                    <button 
                      onClick={() => setShowForm(false)}
                      className="flex items-center text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#0B172A] transition-colors"
                    >
                      <ArrowLeft size={16} className="mr-2" />
                      Geri Dön
                    </button>
                    <h3 className="font-serif text-2xl italic text-[#0B172A]">Yeni İlan Kaydı</h3>
                  </div>

                  <form onSubmit={handleSaveListing} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column - Main Info */}
                    <div className="lg:col-span-2 space-y-12">
                      {/* Basic Info Section */}
                      <section className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                          <Info size={18} className="text-[#B9915B]" />
                          <h4 className="font-serif italic text-lg">Temel Bilgiler</h4>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">İlan Başlığı</label>
                            <input 
                              type="text" 
                              required
                              placeholder="Örn: Boğaz Manzaralı Lüks Villa"
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.title}
                              onChange={(e) => handleInputChange('title', e.target.value)}
                            />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">İşlem Tipi</label>
                              <select 
                                className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                                value={formData.type}
                                onChange={(e) => handleInputChange('type', e.target.value)}
                              >
                                <option value="sale">Satılık</option>
                                <option value="rent">Kiralık</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Kategori</label>
                              <select 
                                className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                                value={formData.category}
                                onChange={(e) => handleInputChange('category', e.target.value)}
                              >
                                <option value="residential">Konut</option>
                                <option value="commercial">Ticari</option>
                                <option value="land">Arsa</option>
                                <option value="project">Proje</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Fiyat</label>
                              <div className="flex">
                                <input 
                                  type="number" 
                                  required
                                  className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                                  value={formData.price}
                                  onChange={(e) => handleInputChange('price', Number(e.target.value))}
                                />
                                <select 
                                  className="bg-gray-100 border-none px-4 text-sm font-bold focus:outline-none"
                                  value={formData.currency}
                                  onChange={(e) => handleInputChange('currency', e.target.value)}
                                >
                                  <option value="TRY">₺</option>
                                  <option value="USD">$</option>
                                  <option value="EUR">€</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Açıklama</label>
                            <textarea 
                              rows={6}
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B] resize-none"
                              placeholder="Mülk hakkında detaylı bilgi verin..."
                              value={formData.description}
                              onChange={(e) => handleInputChange('description', e.target.value)}
                            />
                          </div>
                        </div>
                      </section>

                      {/* Features Section */}
                      <section className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                          <Home size={18} className="text-[#B9915B]" />
                          <h4 className="font-serif italic text-lg">Mülk Özellikleri</h4>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Oda Sayısı</label>
                            <input 
                              type="text" 
                              placeholder="Örn: 3+1"
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.features?.roomCount}
                              onChange={(e) => handleFeatureChange('roomCount', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Net m²</label>
                            <input 
                              type="number" 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.features?.netArea}
                              onChange={(e) => handleFeatureChange('netArea', Number(e.target.value))}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Brüt m²</label>
                            <input 
                              type="number" 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.features?.grossArea}
                              onChange={(e) => handleFeatureChange('grossArea', Number(e.target.value))}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Bina Yaşı</label>
                            <input 
                              type="text" 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.features?.buildingAge}
                              onChange={(e) => handleFeatureChange('buildingAge', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                          {[
                            { id: 'balcony', label: 'Balkon' },
                            { id: 'parking', label: 'Otopark' },
                            { id: 'furnished', label: 'Eşyalı' },
                            { id: 'inSite', label: 'Site İçinde' },
                            { id: 'suitableForCredit', label: 'Krediye Uygun' }
                          ].map((feat) => (
                            <label key={feat.id} className="flex items-center space-x-3 cursor-pointer group">
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 text-[#B9915B] border-gray-200 focus:ring-[#B9915B]"
                                checked={(formData.features as any)?.[feat.id]}
                                onChange={(e) => handleFeatureChange(feat.id, e.target.checked)}
                              />
                              <span className="text-xs text-gray-600 group-hover:text-[#0B172A] transition-colors">{feat.label}</span>
                            </label>
                          ))}
                        </div>
                      </section>

                      {/* Location Section */}
                      <section className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                          <MapPin size={18} className="text-[#B9915B]" />
                          <h4 className="font-serif italic text-lg">Konum Bilgileri</h4>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Şehir</label>
                            <input 
                              type="text" 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.location?.city}
                              onChange={(e) => handleLocationChange('city', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">İlçe</label>
                            <input 
                              type="text" 
                              required
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.location?.district}
                              onChange={(e) => handleLocationChange('district', e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Mahalle</label>
                            <input 
                              type="text" 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.location?.neighborhood}
                              onChange={(e) => handleLocationChange('neighborhood', e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Açık Adres</label>
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                            value={formData.location?.address}
                            onChange={(e) => handleLocationChange('address', e.target.value)}
                          />
                        </div>
                      </section>
                    </div>

                    {/* Right Column - Media & Status */}
                    <div className="space-y-8">
                      <section className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                          <Camera size={18} className="text-[#B9915B]" />
                          <h4 className="font-serif italic text-lg">Görseller</h4>
                        </div>

                        <div className="aspect-[4/3] bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 group hover:border-[#B9915B] transition-colors cursor-pointer">
                          <Plus size={32} className="mb-2 group-hover:scale-110 transition-transform" />
                          <span className="text-[10px] uppercase font-bold tracking-widest">Fotoğraf Ekle</span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="aspect-square bg-gray-100 rounded-sm"></div>
                          <div className="aspect-square bg-gray-100 rounded-sm"></div>
                          <div className="aspect-square bg-gray-100 rounded-sm"></div>
                        </div>

                        <p className="text-[10px] text-gray-400 italic">En az 1 görsel eklenmesi zorunludur. Maksimum 15 görsel yükleyebilirsiniz.</p>
                      </section>

                      <section className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-50 pb-4 mb-6">
                          <Settings size={18} className="text-[#B9915B]" />
                          <h4 className="font-serif italic text-lg">Yayın Ayarları</h4>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">İlan Durumu</label>
                            <select 
                              className="w-full bg-gray-50 border-none p-4 text-sm focus:ring-1 focus:ring-[#B9915B]"
                              value={formData.status}
                              onChange={(e) => handleInputChange('status', e.target.value)}
                            >
                              <option value="active">Yayında</option>
                              <option value="passive">Pasif</option>
                              <option value="sold">Satıldı</option>
                            </select>
                          </div>

                          <label className="flex items-center space-x-3 cursor-pointer group p-4 bg-[#F6F3ED] rounded-sm">
                            <input 
                              type="checkbox" 
                              className="w-4 h-4 text-[#B9915B] border-gray-200 focus:ring-[#B9915B]"
                              checked={formData.isFeatured}
                              onChange={(e) => handleInputChange('isFeatured', e.target.checked)}
                            />
                            <span className="text-xs font-bold uppercase tracking-widest text-[#0B172A]">Öne Çıkan İlan</span>
                          </label>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-[#0B172A] text-white py-5 font-bold uppercase tracking-widest text-xs hover:bg-[#B9915B] transition-all flex items-center justify-center space-x-3 shadow-xl shadow-[#0B172A]/20"
                        >
                          <Save size={18} />
                          <span>İlanı Kaydet</span>
                        </button>
                      </section>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  </main>
</div>
  );
};

export default AdminPage;
