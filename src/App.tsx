import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  FileText, 
  AlertTriangle, 
  MessageSquare, 
  ShoppingBag, 
  ChevronRight, 
  Home, 
  Clock, 
  User, 
  MapPin,
  Megaphone,
  Calendar,
  ArrowRight,
  ChevronLeft,
  Camera,
  Phone,
  Settings,
  LogOut,
  CheckCircle2,
  Info
} from 'lucide-react';

const App = () => {
  // Navigation State: 'home', 'persuratan', 'lapor', 'darurat', 'pasar', 'riwayat', 'notif', 'profil'
  const [view, setView] = useState('home');

  // --- COMPONENT: HEADER SUB-PAGE ---
  const SubHeader = ({ title, target = 'home' }: { title: string, target?: string }) => (
    <div className="bg-white px-6 py-4 flex items-center gap-4 sticky top-0 z-20 border-b border-slate-100">
      <button onClick={() => setView(target)} className="p-2 -ml-2 hover:bg-slate-50 rounded-full text-slate-600">
        <ChevronLeft size={24} />
      </button>
      <h2 className="font-bold text-lg text-slate-800">{title}</h2>
    </div>
  );

  // --- VIEW: HOME (DASHBOARD) ---
  const HomeView = () => {
    const services = [
      { id: 'persuratan', name: 'Persuratan', icon: <FileText className="text-blue-600" />, color: 'bg-blue-50' },
      { id: 'lapor', name: 'Lapor!', icon: <MessageSquare className="text-orange-600" />, color: 'bg-orange-50' },
      { id: 'darurat', name: 'Darurat', icon: <AlertTriangle className="text-red-600" />, color: 'bg-red-50' },
      { id: 'pasar', name: 'Pasar Desa', icon: <ShoppingBag className="text-green-600" />, color: 'bg-green-50' },
    ];

    const statusPengajuan = [
      { id: 1, title: 'SKTM (Beasiswa)', status: 'Diproses', date: '12 Okt 2023', color: 'text-blue-500' },
      { id: 2, title: 'Surat Domisili', status: 'Selesai', date: '10 Okt 2023', color: 'text-green-500' },
    ];

    const news = [
      { id: 1, title: 'Kerja Bakti Massal Minggu Ini', category: 'Kegiatan', time: '2 jam yang lalu', img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&q=80&w=400' },
      { id: 2, title: 'Penyaluran BLT Tahap 4 Dimulai', category: 'Pengumuman', time: '5 jam yang lalu', img: 'https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&q=80&w=400' }
    ];

    return (
      <div className="pb-20">
        <div className="bg-emerald-600 pt-12 pb-20 px-6 rounded-b-[40px] shadow-lg relative">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full border border-white/30 flex items-center justify-center overflow-hidden">
                <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-emerald-100 text-sm">Selamat pagi,</p>
                <h2 className="text-white font-bold text-lg">Budi Setiawan</h2>
              </div>
            </div>
            <button onClick={() => setView('notif')} className="relative p-2 bg-white/20 rounded-xl border border-white/30 text-white">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-emerald-600"></span>
            </button>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center gap-3">
            <MapPin size={18} className="text-emerald-200" />
            <span className="text-white text-sm font-medium">Desa Sukamaju, Kec. Digital</span>
          </div>
        </div>

        <div className="px-6 -mt-12">
          <div className="relative mb-8 shadow-sm">
            <input type="text" placeholder="Cari layanan atau berita..." className="w-full bg-white py-4 pl-12 pr-4 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            <Search className="absolute left-4 top-4 text-slate-400" size={20} />
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-slate-800 mb-4 px-1">Layanan Utama</h3>
            <div className="grid grid-cols-4 gap-4">
              {services.map(service => (
                <div key={service.id} onClick={() => setView(service.id)} className="flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-transform">
                  <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm`}>
                    {React.cloneElement(service.icon, { size: 28 })}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 text-center">{service.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 rounded-2xl p-4 mb-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Megaphone size={16} className="text-blue-200" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-100">Info Penting</span>
              </div>
              <h4 className="font-bold text-sm mb-2">Vaksinasi Booster Gratis di Balai Desa!</h4>
              <button className="bg-white text-blue-600 text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center gap-1">Lihat Detail <ArrowRight size={12} /></button>
            </div>
            <Calendar className="absolute right-[-10px] bottom-[-10px] opacity-20" size={100} />
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-800">Status Pengajuan</h3>
              <button onClick={() => setView('riwayat')} className="text-emerald-600 text-sm font-semibold">Lihat Semua</button>
            </div>
            <div className="space-y-3">
              {statusPengajuan.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-50 p-2.5 rounded-xl"><FileText className="text-slate-400" size={20} /></div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.date}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full bg-slate-50 ${item.color}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-bold text-slate-800 mb-4">Kabar Desa</h3>
            <div className="flex flex-col gap-4">
              {news.map(n => (
                <div key={n.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex h-28">
                  <img referrerPolicy="no-referrer" src={n.img} alt={n.title} className="w-1/3 object-cover" />
                  <div className="p-3 flex flex-col justify-between flex-1">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-600 uppercase mb-1 block">{n.category}</span>
                      <h4 className="font-bold text-sm text-slate-800 line-clamp-2 leading-snug">{n.title}</h4>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400">
                      <Clock size={12} /><span className="text-[10px]">{n.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- VIEW: PERSURATAN ---
  const PersuratanView = () => {
    const letters = [
      'Surat Keterangan Tidak Mampu (SKTM)',
      'Surat Keterangan Domisili',
      'Surat Pengantar Nikah (NA)',
      'Surat Keterangan Usaha (SKU)',
      'Surat Keterangan Kematian',
      'Surat Pindah Penduduk'
    ];

    const [stage, setStage] = useState<'list' | 'form' | 'success'>('list');
    const [selectedLetter, setSelectedLetter] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSelect = (letter: string) => {
      setSelectedLetter(letter);
      setStage('form');
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStage('success');
      }, 1500);
    };

    if (stage === 'success') {
      return (
        <div className="pb-20 h-full flex flex-col pt-12 items-center px-6 text-center">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 border-4 border-emerald-50 shadow-sm">
            <CheckCircle2 size={48} className="text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Pengajuan Berhasil!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed text-sm">
            Pengajuan <strong>{selectedLetter}</strong> Anda berhasil dikirim dan sedang dalam proses verifikasi oleh perangkat desa.
          </p>
          <div className="flex flex-col gap-3 w-full">
            <button 
              onClick={() => setView('riwayat')}
              className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 active:scale-95 transition-transform"
            >
              Cek Status Riwayat
            </button>
            <button 
              onClick={() => setStage('list')}
              className="w-full bg-white text-slate-500 font-bold py-4 rounded-xl border border-slate-200 active:scale-95 transition-transform"
            >
              Ajukan Surat Lainnya
            </button>
          </div>
        </div>
      );
    }

    if (stage === 'form') {
      return (
        <div className="pb-20">
          <div className="bg-white px-6 py-4 flex items-center gap-4 sticky top-0 z-20 border-b border-slate-100">
            <button onClick={() => setStage('list')} className="p-2 -ml-2 hover:bg-slate-50 rounded-full text-slate-600">
              <ChevronLeft size={24} />
            </button>
            <h2 className="font-bold text-lg text-slate-800 truncate">Form Pengajuan</h2>
          </div>
          <div className="p-6">
            <div className="bg-emerald-50 p-4 rounded-2xl mb-6">
              <h3 className="font-bold text-emerald-800 mb-1 leading-snug">{selectedLetter}</h3>
              <p className="text-xs text-emerald-600 leading-relaxed">Lengkapi form di bawah ini dengan data yang sebenarnya untuk mempercepat proses pembuatan surat.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">NIK Pemohon</label>
                <input required type="text" pattern="\d{16}" placeholder="Masukkan 16 digit NIK" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nama Lengkap Sesuai KTP</label>
                <input required type="text" placeholder="Masukkan nama lengkap" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Keperluan / Tujuan</label>
                <input required type="text" placeholder="Cth: Persyaratan Beasiswa" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Keterangan Tambahan (Opsional)</label>
                <textarea placeholder="Tulis catatan jika ada..." className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm h-24 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Upload Dokumen (Opsional)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 gap-2 bg-white hover:bg-slate-50 cursor-pointer transition-colors">
                  <Camera size={28} />
                  <span className="text-xs text-center">Tap untuk foto dokumen pendukung<br/>(KK/KTP/Surat Pengantar RT)</span>
                </div>
              </div>
              <button 
                disabled={loading}
                type="submit" 
                className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 active:scale-[0.98] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-wait mt-4"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Memproses...
                  </>
                ) : 'Kirim Pengajuan'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    return (
      <div className="pb-20">
        <SubHeader title="Layanan Persuratan" />
        <div className="p-6">
          <div className="bg-blue-50 p-4 rounded-2xl mb-6 flex gap-3">
            <Info className="text-blue-600 shrink-0" size={20} />
            <p className="text-xs text-blue-700 leading-relaxed">Pilih jenis surat yang ingin Anda ajukan. Pastikan data profil Anda sudah lengkap untuk mempercepat proses verifikasi.</p>
          </div>
          <div className="space-y-3">
            {letters.map((letter, i) => (
              <div 
                key={i} 
                onClick={() => handleSelect(letter)}
                className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-slate-100 active:bg-slate-50 cursor-pointer transition-colors"
                role="button"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><FileText size={18} /></div>
                  <span className="text-sm font-medium text-slate-700">{letter}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // --- VIEW: LAPOR ---
  const LaporView = () => (
    <div className="pb-20">
      <SubHeader title="Lapor Keluhan" />
      <div className="p-6">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Kategori Laporan</label>
            <select className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none">
              <option>Infrastruktur</option>
              <option>Keamanan</option>
              <option>Kebersihan</option>
              <option>Pelayanan Publik</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Deskripsi Laporan</label>
            <textarea placeholder="Ceritakan detail keluhan Anda..." className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm h-32 focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Foto Bukti (Opsional)</label>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 flex flex-col items-center justify-center text-slate-400 gap-2 bg-white">
              <Camera size={32} />
              <span className="text-xs">Ambil Foto atau Upload</span>
            </div>
          </div>
          <button className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 active:scale-[0.98] transition-all">Kirim Laporan</button>
        </div>
      </div>
    </div>
  );

  // --- VIEW: DARURAT ---
  const DaruratView = () => (
    <div className="pb-20">
      <SubHeader title="Pusat Darurat" />
      <div className="p-6 text-center">
        <div className="bg-red-50 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 border-2 border-red-100">
          <AlertTriangle className="text-red-600" size={40} />
        </div>
        <h3 className="font-bold text-slate-800 text-lg mb-2">Butuh Bantuan Cepat?</h3>
        <p className="text-slate-500 text-sm mb-8">Hubungi pihak berwenang di Desa Sukamaju untuk penanganan segera.</p>
        
        <div className="grid grid-cols-1 gap-4">
          {[
            { name: 'Ambulans Desa', phone: '0812-3456-7890', color: 'bg-red-600' },
            { name: 'Pos Keamanan (Bhabinsa)', phone: '0812-9988-7766', color: 'bg-blue-800' },
            { name: 'Pemadam Kebakaran', phone: '112', color: 'bg-orange-600' },
            { name: 'Satgas COVID-19', phone: '0811-2233-4455', color: 'bg-emerald-700' }
          ].map((contact, i) => (
            <button key={i} className={`${contact.color} text-white p-4 rounded-2xl flex items-center justify-between shadow-lg active:scale-95 transition-all`}>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-2 rounded-xl"><Phone size={20} /></div>
                <div className="text-left">
                  <p className="text-xs font-medium opacity-80">{contact.name}</p>
                  <p className="font-bold">{contact.phone}</p>
                </div>
              </div>
              <ChevronRight size={20} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: PASAR DESA ---
  const PasarView = () => {
    const [stage, setStage] = useState<'list' | 'detail' | 'checkout' | 'payment' | 'success'>('list');
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [quantity, setQuantity] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [loading, setLoading] = useState(false);

    const products = [
      { id: 1, name: 'Kripik Singkong Madu', price: 15000, priceStr: 'Rp 15.000', seller: 'Ibu Ani', img: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?auto=format&fit=crop&q=80&w=200', desc: 'Kripik singkong manis dengan madu asli dari peternakan lebah desa. Renyah dan cocok untuk camilan keluarga.' },
      { id: 2, name: 'Anyaman Bambu', price: 45000, priceStr: 'Rp 45.000', seller: 'Bpk. Toto', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=200', desc: 'Anyaman bambu asli buatan tangan. Kuat, tahan lama, dan cocok untuk hiasan atau tempat barang.' },
      { id: 3, name: 'Madu Hutan Murni', price: 85000, priceStr: 'Rp 85.000', seller: 'Kel. Tani', img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=200', desc: 'Madu hutan murni tanpa campuran. Diambil langsung dari hutan desa oleh kelompok tani lokal.' },
      { id: 4, name: 'Telur Ayam Kampung', price: 28000, priceStr: 'Rp 28.000', seller: 'Peternak Jaya', img: 'https://images.unsplash.com/photo-1582722872445-44ad5c7c0060?auto=format&fit=crop&q=80&w=200', desc: 'Telur ayam kampung segar, langsung dari peternakan. Kaya nutrisi dan sehat.' }
    ];

    const handleBuyNow = () => setStage('checkout');

    const handleCheckout = () => setStage('payment');

    const handlePayment = () => {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStage('success');
      }, 1500);
    };

    if (stage === 'success') {
      return (
        <div className="pb-20 h-full flex flex-col pt-12 items-center px-6 text-center">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 border-4 border-emerald-50 shadow-sm">
            <CheckCircle2 size={48} className="text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Pesanan Berhasil!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed text-sm">
            Pesanan <strong>{selectedItem?.name}</strong> Anda telah diteruskan ke mitra penjual. Silakan tunggu barang dikirim.
          </p>
          <div className="flex flex-col gap-3 w-full">
            <button 
              onClick={() => setView('riwayat')}
              className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 active:scale-95 transition-transform"
            >
              Cek Status Pesanan
            </button>
            <button 
              onClick={() => {
                setStage('list');
                setSelectedItem(null);
                setQuantity(1);
                setPaymentMethod('');
              }}
              className="w-full bg-white text-slate-500 font-bold py-4 rounded-xl border border-slate-200 active:scale-95 transition-transform"
            >
              Kembali Belanja
            </button>
          </div>
        </div>
      );
    }

    if (stage === 'payment') {
      const ongkir = 5000;
      const total = (selectedItem?.price * quantity) + ongkir;
      return (
        <div className="pb-20 bg-slate-50 min-h-screen">
          <div className="bg-white px-6 py-4 flex items-center gap-4 sticky top-0 z-20 border-b border-slate-100">
            <button onClick={() => setStage('checkout')} className="p-2 -ml-2 hover:bg-slate-50 rounded-full text-slate-600">
              <ChevronLeft size={24} />
            </button>
            <h2 className="font-bold text-lg text-slate-800 truncate">Pilih Pembayaran</h2>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <h3 className="font-bold text-slate-800 mb-3">Metode Pembayaran</h3>
              <div className="space-y-3">
                {[
                  { id: 'cod', name: 'Bayar di Tempat (COD)', desc: 'Bayar tunai ke kurir desa saat barang tiba' },
                  { id: 'transfer', name: 'Transfer Bank', desc: 'Transfer ke rekening resmi BUMDes' },
                  { id: 'ewallet', name: 'E-Wallet (Dana, OVO, GoPay)', desc: 'Pembayaran instan via dompet digital' }
                ].map(method => (
                  <div 
                    key={method.id} 
                    onClick={() => setPaymentMethod(method.id)}
                    className={`border p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-200 bg-white'}`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${paymentMethod === method.id ? 'border-emerald-600' : 'border-slate-300'}`}>
                      {paymentMethod === method.id && <div className="w-2.5 h-2.5 bg-emerald-600 rounded-full"></div>}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{method.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{method.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-500">Total Tagihan</span>
                <span className="font-bold text-emerald-600">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button 
              onClick={handlePayment}
              disabled={!paymentMethod || loading}
              className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-100 active:scale-[0.98] transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-wait mt-4"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Memproses...
                </>
              ) : 'Bayar Sekarang'}
            </button>
          </div>
        </div>
      );
    }

    if (stage === 'checkout') {
      const ongkir = 5000;
      const subtotal = selectedItem?.price * quantity;
      const total = subtotal + ongkir;

      return (
        <div className="pb-36 bg-slate-50 min-h-screen">
          <div className="bg-white px-6 py-4 flex items-center gap-4 sticky top-0 z-20 border-b border-slate-100 shadow-sm">
            <button onClick={() => setStage('detail')} className="p-2 -ml-2 hover:bg-slate-50 rounded-full text-slate-600">
              <ChevronLeft size={24} />
            </button>
            <h2 className="font-bold text-lg text-slate-800 truncate">Checkout</h2>
          </div>
          
          <div className="p-6 space-y-4">
            {/* Alamat */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-3 text-slate-800">
                <MapPin size={18} className="text-emerald-600" />
                <h3 className="font-bold text-sm">Alamat Pengiriman</h3>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <p className="font-bold text-sm text-slate-800">Budi Setiawan</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Jl. Flamboyan No. 45, RT 02 / RW 04, Desa Sukamaju, Kec. Digital, 12345</p>
                <p className="text-xs text-slate-500 mt-1">0812-3456-7890</p>
              </div>
              <button className="text-emerald-600 text-xs font-bold w-full mt-3 py-2 bg-emerald-50 rounded-lg">Ganti Alamat</button>
            </div>

            {/* Produk */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-sm text-slate-800 mb-3 border-b border-slate-100 pb-2">Pesanan Anda</h3>
              <div className="flex gap-4">
                <img src={selectedItem?.img} alt={selectedItem?.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-800">{selectedItem?.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{quantity} x Rp {selectedItem?.price.toLocaleString('id-ID')}</p>
                  <p className="text-sm font-bold text-emerald-600 mt-1">Rp {subtotal.toLocaleString('id-ID')}</p>
                </div>
              </div>
            </div>

            {/* Rincian */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-sm text-slate-800 mb-3 border-b border-slate-100 pb-2">Rincian Pembayaran</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal Produk</span>
                  <span className="font-medium text-slate-800">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Ongkos Kirim (Kurir Desa)</span>
                  <span className="font-medium text-slate-800">Rp {ongkir.toLocaleString('id-ID')}</span>
                </div>
              </div>
              <div className="flex justify-between mt-4 pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-800">Total Belanja</span>
                <span className="font-bold text-emerald-600 text-lg">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>

           {/* Bottom specific for checkout */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex flex-col md:flex-row justify-between items-center z-[60] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] mx-auto md:max-w-md">
              <div className="w-full">
                  <button onClick={handleCheckout} className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-100 active:scale-[0.98] transition-all">Pilih Metode Pembayaran</button>
              </div>
          </div>
        </div>
      )
    }

    if (stage === 'detail' && selectedItem) {
      return (
        <div className="pb-36 bg-white min-h-screen">
          <div className="relative">
            <button onClick={() => setStage('list')} className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center text-slate-800 shadow-sm border border-white/40">
              <ChevronLeft size={24} />
            </button>
            <img src={selectedItem.img} alt={selectedItem.name} className="w-full h-72 object-cover" />
          </div>
          <div className="p-6 -mt-6 relative bg-white rounded-t-3xl shadow-[0_-8px_20px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Produk Desa</span>
            </div>
            <h2 className="text-xl font-bold text-slate-800 leading-tight">{selectedItem.name}</h2>
            <p className="text-2xl font-bold text-emerald-600 mt-2">{selectedItem.priceStr}</p>
            
            <div className="mt-6 flex items-center gap-3 pb-6 border-b border-slate-100">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                <User size={20} className="text-slate-500" />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-800">{selectedItem.seller}</p>
                <p className="text-xs text-slate-500 mt-0.5">Penjual Terverifikasi ✅</p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-slate-800 mb-2">Deskripsi Produk</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{selectedItem.desc}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-slate-800 mb-3">Pilih Jumlah</h3>
              <div className="flex items-center gap-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:scale-95"><ChevronLeft strokeWidth={3} size={16} /></button>
                <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 active:scale-95"><ChevronRight strokeWidth={3} size={16} /></button>
              </div>
            </div>
          </div>

          {/* Bottom bar specific to detail */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-4 flex justify-between items-center z-[60] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] mx-auto md:max-w-md">
            <div className="flex flex-col flex-1">
              <span className="text-xs text-slate-500 font-medium">Total Harga</span>
              <span className="text-lg font-bold text-emerald-600">Rp {(selectedItem.price * quantity).toLocaleString('id-ID')}</span>
            </div>
            <button onClick={handleBuyNow} className="bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-emerald-100 active:scale-[0.98] transition-all">Beli Sekarang</button>
          </div>
        </div>
      );
    }

    return (
      <div className="pb-20">
        <SubHeader title="Pasar Desa" />
        <div className="px-6 pt-4">
          <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
            {['Semua', 'Makanan', 'Kerajinan', 'Pertanian', 'Jasa'].map((cat, i) => (
              <button 
                key={i} 
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${activeCategory === cat ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100' : 'bg-white text-slate-500 border border-slate-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 mt-2">
            {products.map((item, i) => (
              <div 
                key={i} 
                onClick={() => {
                  setSelectedItem(item);
                  setQuantity(1);
                  setStage('detail');
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer active:scale-[0.98] transition-transform"
              >
                <img referrerPolicy="no-referrer" src={item.img} alt={item.name} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{item.name}</h4>
                  <p className="text-emerald-600 font-bold text-[13px] mt-1">{item.priceStr}</p>
                  <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-400">
                    <User size={10} /> <span>{item.seller}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // --- VIEW: RIWAYAT ---
  const RiwayatView = () => (
    <div className="pb-20">
      <SubHeader title="Riwayat Aktivitas" />
      <div className="p-6">
        <div className="space-y-4">
          {[
            { type: 'Persuratan', title: 'SKTM (Beasiswa)', status: 'Diproses', date: '12 Okt 2023' },
            { type: 'Persuratan', title: 'Surat Domisili', status: 'Selesai', date: '10 Okt 2023' },
            { type: 'Laporan', title: 'Jalan Berlubang RT 04', status: 'Ditinjau', date: '08 Okt 2023' },
            { type: 'Pasar', title: 'Pembelian Kripik Singkong', status: 'Berhasil', date: '05 Okt 2023' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
              <div className={`p-3 rounded-xl ${item.status === 'Selesai' || item.status === 'Berhasil' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                {item.type === 'Persuratan' ? <FileText size={20} /> : item.type === 'Laporan' ? <MessageSquare size={20} /> : <ShoppingBag size={20} />}
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">{item.type}</p>
                <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.date}</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${item.status === 'Selesai' || item.status === 'Berhasil' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: INBOX ---
  const InboxView = () => (
    <div className="pb-20">
      <SubHeader title="Notifikasi" />
      <div className="p-6">
        <div className="space-y-1">
          {[
            { title: 'Dokumen Selesai!', desc: 'Surat Domisili Anda sudah bisa diambil di kantor desa.', time: '1 jam yang lalu', unread: true },
            { title: 'Laporan Diterima', desc: 'Laporan mengenai jalan rusak sedang diproses oleh petugas.', time: 'Kemarin', unread: false },
            { title: 'Update Aplikasi', desc: 'Nikmati fitur Pasar Desa versi terbaru sekarang.', time: '2 hari yang lalu', unread: false }
          ].map((n, i) => (
            <div key={i} className={`p-4 flex gap-4 border-b border-slate-100 ${n.unread ? 'bg-emerald-50/50' : 'bg-white'}`}>
              <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${n.unread ? 'bg-emerald-600' : 'transparent'}`}></div>
              <div>
                <h4 className={`text-sm ${n.unread ? 'font-bold' : 'font-medium'} text-slate-800`}>{n.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.desc}</p>
                <p className="text-[10px] text-slate-400 mt-2">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: PROFIL ---
  const ProfilView = () => (
    <div className="pb-20">
      <div className="bg-emerald-600 p-8 pt-12 text-center text-white rounded-b-[40px]">
        <div className="relative inline-block">
          <img referrerPolicy="no-referrer" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" alt="Profile" className="w-24 h-24 rounded-3xl border-4 border-white/20 object-cover" />
          <button className="absolute -bottom-2 -right-2 bg-white text-emerald-600 p-2 rounded-xl shadow-lg"><Camera size={16} /></button>
        </div>
        <h2 className="font-bold text-xl mt-4">Budi Setiawan</h2>
        <p className="text-emerald-100 text-sm">NIK: 3275081234560001</p>
      </div>
      <div className="p-6">
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden mb-6">
          {[
            { label: 'Informasi Pribadi', icon: <User size={18} /> },
            { label: 'Pengaturan Akun', icon: <Settings size={18} /> },
            { label: 'Bantuan & FAQ', icon: <Info size={18} /> }
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center justify-between p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3 text-slate-700">
                <span className="text-slate-400">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <ChevronRight size={16} className="text-slate-300" />
            </button>
          ))}
          <button className="w-full flex items-center gap-3 p-4 text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={18} />
            <span className="text-sm font-bold">Keluar Aplikasi</span>
          </button>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Versi Aplikasi 2.4.0</p>
        </div>
      </div>
    </div>
  );

  // --- RENDER LOGIC ---
  const renderView = () => {
    switch (view) {
      case 'persuratan': return <PersuratanView />;
      case 'lapor': return <LaporView />;
      case 'darurat': return <DaruratView />;
      case 'pasar': return <PasarView />;
      case 'riwayat': return <RiwayatView />;
      case 'notif': return <InboxView />;
      case 'profil': return <ProfilView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900 mx-auto shadow-2xl relative overflow-x-hidden md:max-w-md">
      
      {/* Content Area */}
      {renderView()}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50 rounded-t-[24px] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] mx-auto md:max-w-md">
        {[
          { id: 'home', label: 'Beranda', icon: <Home size={22} /> },
          { id: 'riwayat', label: 'Riwayat', icon: <Clock size={22} /> },
          { id: 'search-main', label: 'Search', icon: <Search size={24} />, special: true },
          { id: 'notif', label: 'Inbox', icon: <Bell size={22} /> },
          { id: 'profil', label: 'Profil', icon: <User size={22} /> },
        ].map((btn) => btn.special ? (
          <div key={btn.id} className="-mt-12 bg-white p-1.5 rounded-full shadow-lg">
            <button 
              onClick={() => setView('home')}
              className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-emerald-200 shadow-xl active:scale-95 transition-transform"
            >
              {btn.icon}
            </button>
          </div>
        ) : (
          <button 
            key={btn.id}
            onClick={() => setView(btn.id)}
            className={`flex flex-col items-center gap-1 transition-all ${view === btn.id ? 'text-emerald-600' : 'text-slate-400'}`}
          >
            {React.cloneElement(btn.icon as React.ReactElement<any>, { className: view === btn.id ? 'stroke-[2.5px]' : '' })}
            <span className="text-[10px] font-bold">{btn.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
