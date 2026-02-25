
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import {
  Crown,
  Star,
  MapPin,
  TrendingUp,
  Clock,
  Users,
  Award,
  Zap,
  Globe,
  Building2,
  Sparkles,
  Flame,
  CheckCircle2,
  ArrowRight,
  Lock,
  ShieldCheck,
  Rocket,
  GraduationCap,
  Wallet,
  Truck,
  Factory,
  Store,
  Database,
  BarChart3,
  Network,
  Handshake,
  Target,
  FileText,
  CreditCard,
  Smartphone,
  Megaphone,
  Briefcase,
  Gem,
  Anchor,
  Plane,
  Warehouse,
  ChartLine,
  Hammer,
  Shield,
  Eye,
  LockKeyhole,
  Gift,
  Infinity,
  Trophy,
  Crown as CrownIcon,
  Earth,
  Ship,
  PlaneTakeoff,
  Banknote,
  Coins,
  PiggyBank,
  Building as BuildingIcon,
  Landmark,
  Scale,
  Gavel,
  FileCheck,
  FileSignature,
  Scroll,
  Globe2,
  Languages,
  Navigation,
  Compass,
  Map,
  Radar,
  Satellite,
  Radio,
  Wifi,
  Server,
  Cloud,
  Cpu,
  Fingerprint,
  QrCode,
  BarChart as BarChartIcon,
  PieChart,
  LineChart as LineChartIcon,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Share2,
  Link2,
  ExternalLink,
  Copy,
  Download,
  Upload,
  Send,
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  Timer,
  Stopwatch,
  Hourglass,
  AlertTriangle,
  AlertCircle,
  CheckCircle as CheckCircleIcon,
  XCircle,
  Info,
  HelpCircle,
  Star as StarIcon,
  Medal as MedalIcon,
  Award as AwardIcon,
  Trophy as TrophyIcon,
  Crown2,
  Target as TargetIcon,
  Zap as ZapIcon,
  Flame as FlameIcon,
  Sparkles as SparklesIcon,
  Brain
} from 'lucide-react';

type MembershipTier = 'petani' | 'founding' | 'koperasi' | 'kecamatan' | 'kabupaten' | 'provinsi' | 'regional';

interface TierInfo {
  id: MembershipTier;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  value: string[];
  icon: React.ElementType;
  color: string;
  badge?: string;
  highlight?: string;
  discount?: string;
}


const tiers: TierInfo[] = [
  {
    id: 'petani',
    name: 'Petani Digital',
    price: 0,
    description: 'Subsidi Ekosistem untuk Petani & Pekebun',
    value: [
      'Akses pppbisnis.com Full',
      'Passport Blockchain Digital',
      'Dashboard Manajemen Hasil Panen',
      'Pelatihan Digital Farming',
      'Akses Marketplace Desa',
      'Sertifikasi Produk Ekspor'
    ],
    icon: SparklesIcon,
    color: 'from-amber-400 to-amber-600',
    badge: 'AWARDEE: BEASISWA DIGITAL PETANI (GRATIS) - Dibiayai Ekosistem'
  },
  {
    id: 'founding',
    name: 'Anggota Awal JEP3',
    price: 250000,
    originalPrice: 1000000,
    description: 'Kuasai Cara Bertahan Hidup & Raup Cuan di Era Digital 2026-2030 - Individu',
    value: [
      'Menjadi Anggota Awal JEP3 - Status Eksklusif',
      'Akses pppbisnis.com Premium',
      'Passport Blockchain Digital',
      'Priority Support 24/7',
      'Akses Komunitas Eksklusif',
      'Diskon Ekosistem 50%'
    ],
    icon: CrownIcon,
    color: 'from-purple-500 to-purple-700',
    highlight: 'POPULER',
    discount: '75% OFF'
  },
  {
    id: 'koperasi',
    name: 'Koperasi & BUMDes Aggregator',
    price: 2500000,
    originalPrice: 10000000,
    description: 'Modal Rp10 Juta - Aggregator Produk Desa',
    value: [
      'Hak Agregasi Produk Desa',
      'Dashboard Manajemen Anggota',
      'Lisensi Reseller Pusat',
      'Sistem Komisi Multi-Level',
      'Pelatihan Manajemen Koperasi',
      'Akses Logistik Prioritas'
    ],
    icon: Users,
    color: 'from-blue-500 to-blue-700',
    discount: '75% OFF'
  },
  {
    id: 'kecamatan',
    name: 'Regional Builder (Kecamatan)',
    price: 10000000,
    originalPrice: 40000000,
    description: 'Level Kecamatan - Monopol Area Eksklusif',
    value: [
      'Lisensi Wilayah Eksklusif Kecamatan',
      'Bagi Hasil Transaksi Kecamatan',
      'Manajemen 10-20 Desa Binaan',
      'Hak Distribusi Logistik Lokal',
      'Akses Data Real-time Wilayah',
      'Branding Co-Branding JEP3'
    ],
    icon: MapPin,
    color: 'from-emerald-500 to-emerald-700',
    discount: '75% OFF'
  },
  {
    id: 'kabupaten',
    name: 'Regional Builder (Kabupaten/Kota)',
    price: 15000000,
    originalPrice: 60000000,
    description: 'Level Kabupaten - Akses 10-100 Desa',
    value: [
      'Akses 10-100 Desa Binaan',
      'Hak Distribusi Logistik Regional',
      'Revenue Sharing Kabupaten',
      'Akses Data Nasional Terintegrasi',
      'Kursi di Dewan Regional',
      'Priority Ekspor & Import'
    ],
    icon: Globe,
    color: 'from-orange-500 to-orange-700',
    discount: '75% OFF'
  },
  {
    id: 'provinsi',
    name: 'Provincial Master Partner',
    price: 125000000,
    originalPrice: 500000000,
    description: 'Level Provinsi - Akses Multi-Kabupaten',
    value: [
      'Akses Multi-Kabupaten Binaan',
      'Hak Distribusi Logistik Provinsi',
      'Revenue Sharing Provinsi',
      'Kursi di Dewan Provinsi',
      'Priority Ekspor Nasional',
      'Co-Branding Provinsi JEP3'
    ],
    icon: Globe2,
    color: 'from-cyan-500 to-blue-600',
    discount: '75% OFF'
  },
  {
    id: 'regional',
    name: 'Regional Global Partner',
    price: 1000000000,
    originalPrice: 4000000000,
    description: 'Level Regional - Domination Multi-Negara',
    value: [
      'Kursi di Dewan Penasihat Regional',
      'Akses Data Regional Full',
      'Co-Branding Regional JEP3',
      'Prioritas Investasi Ekosistem',
      'Akses VIP Event Dunia',
      'Custom Partnership Agreement'
    ],
    icon: Building2,
    color: 'from-rose-500 to-rose-700',
    highlight: 'EXCLUSIVE',
    discount: '75% OFF'
  }
];

export default function JEPreLaunchRegistration() {
  const [selectedTier, setSelectedTier] = useState<MembershipTier | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState({ days: 7, hours: 23, minutes: 59, seconds: 59 });
  const [remainingSlots, setRemainingSlots] = useState(847);
  const [incomeRange, setIncomeRange] = useState([5000000]);
  const [projectedIncome, setProjectedIncome] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    location: ''
  });
  const [pledgeAccepted, setPledgeAccepted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [particles, setParticles] = useState<Array<{ id: number; left: string; top: string; delay: string; duration: string }>>([]);

  // Animation on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  // Generate particles only on client-side to avoid hydration error
  useEffect(() => {
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${3 + Math.random() * 4}s`
    }));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(generatedParticles);
  }, []);

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 0; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live slots counter
  useEffect(() => {
    const slotsInterval = setInterval(() => {
      setRemainingSlots(prev => {
        if (prev > 0 && Math.random() > 0.7) {
          return prev - Math.floor(Math.random() * 3) - 1;
        }
        return prev;
      });
    }, 30000);
    return () => clearInterval(slotsInterval);
  }, []);

  // AI Income Predictor
  useEffect(() => {
    const calculate = () => {
      const multiplier = 3.5 + Math.random() * 2;
      return Math.round(incomeRange[0] * multiplier);
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProjectedIncome(calculate());
  }, [incomeRange]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatCompactCurrency = (amount: number) => {
    if (amount >= 1000000000) {
      const miliar = amount / 1000000000;
      return `Rp${miliar % 1 === 0 ? miliar.toFixed(0) : miliar.toFixed(1)} Miliar`;
    } else if (amount >= 1000000) {
      const juta = amount / 1000000;
      return `Rp${juta % 1 === 0 ? juta.toFixed(0) : juta.toFixed(1)} Juta`;
    } else if (amount >= 1000) {
      const ribu = amount / 1000;
      return `Rp${ribu % 1 === 0 ? ribu.toFixed(0) : ribu.toFixed(1)} Ribu`;
    }
    return `Rp${amount}`;
  };

  const handleTierSelect = (tierId: MembershipTier) => {
    setSelectedTier(tierId);
    if (currentStep === 1) {
      setCurrentStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeAccepted || !selectedTier) return;

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tier: selectedTier,
          projectedIncome: projectedIncome || 0
        })
      });

      if (response.ok) {
        alert('Pendaftaran Berhasil! Tim kami akan menghubungi Anda segera.');
      } else {
        alert('Terjadi kesalahan. Silakan coba lagi.');
      }
    } catch (error) {
      alert('Terjadi kesalahan koneksi. Silakan coba lagi.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Green gradient overlays */}
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-emerald-200/30 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-full h-1/3 bg-gradient-to-t from-green-200/30 to-transparent animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 left-0 w-full h-1/3 bg-gradient-to-r from-emerald-100/20 via-transparent to-green-100/20 animate-pulse delay-500"></div>
        
        {/* Animated green orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating particles - green */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-3 h-3 bg-emerald-400/40 rounded-full animate-float"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration
            }}
          ></div>
        ))}
      </div>

      {/* Hero Section */}
      <header className={`relative overflow-hidden border-b border-emerald-200 bg-gradient-to-r from-emerald-100/50 via-green-100/50 to-emerald-100/50 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-4 py-16 relative">
          <div className="text-center space-y-8">
            {/* PRE-LAUNCH Badge */}
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white border-0 px-8 py-3 text-sm font-bold rounded-full animate-bounce shadow-lg shadow-emerald-500/50">
              <FlameIcon className="w-5 h-5" />
              <span>PRE-LAUNCH EXCLUSIVE - SLOT TERBATAS</span>
              <FlameIcon className="w-5 h-5" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Jangan Jadi Penonton Di Negaramu Sendiri.
            </h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-emerald-900/90 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              Jadilah Pendiri Peradaban Ekonomi Baru.
            </h2>
            
            {/* Sub-headline */}
            <p className="text-lg md:text-2xl text-slate-700 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
              2026 adalah titik balik sejarah. Tiket masuk ke Ekosistem JE-P3 (pppbisnis.com) sekarang terbuka.
              <span className="text-emerald-600 font-bold block mt-2 animate-pulse"> Slot terbatas - Daftar sekarang sebelum penuh!</span>
            </p>

            {/* Countdown Timer - Super Animated */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-lg blur-lg opacity-40 group-hover:opacity-60 transition-all duration-300"></div>
                  <div className="relative bg-gradient-to-b from-white to-emerald-50 border-2 border-emerald-400 rounded-lg p-6 md:p-8 min-w-[120px] md:min-w-[140px] transform transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-500 shadow-xl">
                    <div className="text-4xl md:text-5xl font-black text-emerald-600 font-mono">{String(value).padStart(2, '0')}</div>
                    <div className="text-xs md:text-sm text-emerald-700 uppercase tracking-widest mt-2 font-semibold">{unit}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Proof Counter - Urgency */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-600">
              <div className="flex items-center gap-3 bg-red-500/10 border-2 border-red-400 rounded-full px-6 py-4 animate-pulse hover:scale-105 transition-transform cursor-default">
                <Users className="w-6 h-6 text-red-500" />
                <div className="text-left">
                  <span className="text-red-600 font-black text-2xl">{remainingSlots.toLocaleString()}</span>
                  <span className="text-red-700 font-semibold text-sm block">Slot Terbatas Tersisa</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-emerald-500/10 border-2 border-emerald-400 rounded-full px-6 py-4 hover:scale-105 transition-transform cursor-default">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
                <div className="text-left">
                  <span className="text-emerald-700 font-black text-2xl">9,153</span>
                  <span className="text-emerald-800 font-semibold text-sm block">Orang Sudah Mendaftar</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-green-500/10 border-2 border-green-400 rounded-full px-6 py-4 hover:scale-105 transition-transform cursor-default">
                <Globe className="w-6 h-6 text-green-600" />
                <div className="text-left">
                  <span className="text-green-700 font-black text-2xl">195+</span>
                  <span className="text-green-800 font-semibold text-sm block">Negara Tersedia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 space-y-20 relative">
        {/* 💡 BRILLIANT: Era Digital 2026-2030 Survival Section */}
        <section className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="bg-gradient-to-br from-red-50 via-orange-50 to-emerald-50 border-2 border-red-300 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            {/* Animated warning background */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjAgMjBMMjAgMjBIMjBWMjBaIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')]"></div>
            </div>

            <div className="relative z-10">
              {/* Alert Banner */}
              <div className="inline-flex items-center gap-3 bg-red-500 text-white px-8 py-4 rounded-full mb-8 animate-pulse shadow-lg shadow-red-500/30">
                <AlertTriangle className="w-8 h-8 text-white" />
                <div className="text-center">
                  <p className="text-white font-black text-xl">PERINGATAN KRUSIAL</p>
                  <p className="text-red-100 font-semibold text-sm">2026-2030 ADALAH TITIK BALIK SEJARAH</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>

              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-6 leading-tight">
                  Era Digital 2026-2030 Akan
                  <br />
                  <span className="text-red-600">MENGHANCURKAN</span> atau
                  <span className="text-emerald-600">MENGHIDUPKAN</span> Anda
                </h2>
                <p className="text-xl text-slate-700 max-w-4xl mx-auto leading-relaxed">
                  Dalam 5 tahun ke depan, jutaan bisnis akan <strong className="text-red-600">tutup</strong> karena tidak bisa adaptasi.
                  Tapi mereka yang <strong className="text-emerald-600">siap</strong> akan menghasilkan <strong className="text-emerald-700">miliaran rupiah</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* TANTANGAN - Red Side */}
                <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-8 space-y-6 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <XCircle className="w-10 h-10 text-red-500" />
                    <h3 className="text-2xl font-black text-red-600">TANTANGAN 2026-2030</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-red-500 font-black text-lg">✗</span>
                      <div>
                        <strong className="text-red-700">AI & Otomatisasi</strong> akan menggantikan 40% pekerjaan konvensional
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-red-500 font-black text-lg">✗</span>
                      <div>
                        <strong className="text-red-700">Kompetisi Global</strong> - Produk lokal harus bersaing dengan 195+ negara
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-red-500 font-black text-lg">✗</span>
                      <div>
                        <strong className="text-red-700">Perubahan Konsumen</strong> - 80% transaksi akan pindah ke digital
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-red-500 font-black text-lg">✗</span>
                      <div>
                        <strong className="text-red-700">Supply Chain Digital</strong> - Tradisional akan tergerus
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-red-500 font-black text-lg">✗</span>
                      <div>
                        <strong className="text-red-700">Inflasi & Ekonomi Digital</strong> - Hanya yang adaptif yang bertahan
                      </div>
                    </li>
                  </ul>
                </div>

                {/* SOLUSI - Green Side */}
                <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-8 space-y-6 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    <h3 className="text-2xl font-black text-emerald-700">SOLUSI JE-P3</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-emerald-600 font-black text-lg">✓</span>
                      <div>
                        <strong className="text-emerald-700">Pelatihan AI & Digital</strong> - Kuasai teknologi masa depan
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-emerald-600 font-black text-lg">✓</span>
                      <div>
                        <strong className="text-emerald-700">Akses Global 195+ Negara</strong> - Pasarkan produk ke dunia
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-emerald-600 font-black text-lg">✓</span>
                      <div>
                        <strong className="text-emerald-700">Marketplace Terintegrasi</strong> - Jualan otomatis 24/7
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-emerald-600 font-black text-lg">✓</span>
                      <div>
                        <strong className="text-emerald-700">Supply Chain Digital</strong> - Blockchain & sistem modern
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <span className="text-emerald-600 font-black text-lg">✓</span>
                      <div>
                        <strong className="text-emerald-700">Network 9,000+ Pengusaha</strong> - Kolaborasi & peluang baru
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* HOW TO SURVIVE & THRIVE Section */}
              <div className="bg-gradient-to-r from-emerald-100 to-green-100 border-2 border-emerald-400 rounded-2xl p-8 mb-8 shadow-md">
                <h3 className="text-3xl font-black text-emerald-800 text-center mb-6">
                  💎 CARA BERTAHAN HIDUP & RAIH BANYAK UANG DI ERA DIGITAL 2026-2030
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-xl p-6 text-center border-2 border-emerald-300 shadow-md">
                    <div className="text-5xl mb-4">🎯</div>
                    <h4 className="text-xl font-bold text-emerald-800 mb-3">1. DAFTAR SEKARANG</h4>
                    <p className="text-slate-700 text-base">
                      Ambil kesempatan 75% OFF sebelum 847 slot ini penuh. Status Anggota Awal eksklusif.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center border-2 border-emerald-300 shadow-md">
                    <div className="text-5xl mb-4">📚</div>
                    <h4 className="text-xl font-bold text-emerald-800 mb-3">2. KUASAI DIGITAL SKILLS</h4>
                    <p className="text-slate-700 text-base">
                      Pelatihan intensif AI, blockchain, marketplace, dan supply chain digital modern.
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center border-2 border-emerald-300 shadow-md">
                    <div className="text-5xl mb-4">🚀</div>
                    <h4 className="text-xl font-bold text-emerald-800 mb-3">3. RAIH CUAN BESAR</h4>
                    <p className="text-slate-700 text-base">
                      Akses 195+ negara, 9,000+ network, dan sistem yang menghasilkan income 24/7.
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Message */}
              <div className="text-center">
                <div className="inline-block bg-gradient-to-r from-red-100 to-emerald-100 border-2 border-red-400 rounded-2xl px-10 py-6">
                  <p className="text-slate-800 text-2xl font-bold mb-2">
                    ⚡ PILIHAN ANDA SEKARANG:
                  </p>
                  <p className="text-red-600 text-xl mb-3">
                    TERTINGGAL di era digital ATAU
                  </p>
                  <p className="text-emerald-700 text-2xl font-black animate-pulse">
                    MENGUASAI ERA DIGITAL & RAIH KESUKSESAN
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Income Predictor */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
          <Card className="bg-gradient-to-br from-white to-emerald-50 border-2 border-emerald-300 overflow-hidden hover:border-emerald-500 transition-all duration-500 hover:scale-[1.02] shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rounded-full blur-3xl"></div>
            <CardHeader className="px-6 sm:px-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="p-4 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl shadow-lg shadow-emerald-500/50 animate-pulse">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <div className="text-left">
                  <CardTitle className="text-2xl sm:text-3xl md:text-4xl text-slate-800">AI Income Predictor</CardTitle>
                  <CardDescription className="text-slate-600 text-base md:text-lg mt-2">
                    Lihat potensi penghasilan Anda dalam 3 tahun bergabung dengan JE-P3
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-10 pt-8 px-6 sm:px-8">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <Label className="text-slate-800 text-lg sm:text-xl font-bold">
                    Pendapatan Saat Ini: <span className="text-emerald-600 font-bold">{formatCurrency(incomeRange[0])}</span>
                  </Label>
                  <div className="text-slate-500 text-sm">Geser untuk simulasi</div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-green-400/20 rounded-full blur-xl animate-pulse"></div>
                  <input
                    type="range"
                    min="1000000"
                    max="100000000"
                    step="500000"
                    value={incomeRange[0]}
                    onChange={(e) => setIncomeRange([Number(e.target.value)])}
                    className="relative w-full h-4 bg-slate-200 rounded-full appearance-none cursor-pointer accent-emerald-500 shadow-lg shadow-emerald-500/30"
                  />
                </div>
                <div className="flex justify-between text-xs sm:text-sm text-slate-500 font-medium gap-2">
                  <span className="bg-slate-200 px-2 sm:px-3 py-1 rounded-full text-center flex-1">Rp1 Juta</span>
                  <span className="bg-slate-200 px-2 sm:px-3 py-1 rounded-full text-center flex-1">Rp50 Juta</span>
                  <span className="bg-slate-200 px-2 sm:px-3 py-1 rounded-full text-center flex-1">Rp100 Juta</span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-green-400/30 rounded-3xl blur-2xl animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-emerald-50 to-green-100 border-2 border-emerald-400 rounded-3xl p-6 sm:p-10 text-center backdrop-blur-sm">
                  <div className="text-slate-700 text-lg sm:text-xl mb-6 font-semibold">Potensi Income Anda dalam 3 Tahun:</div>
                  {projectedIncome ? (
                    <>
                      <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-700 mb-6 animate-in zoom-in duration-500">
                        {formatCompactCurrency(projectedIncome)}
                      </div>
                      <div className="flex items-center justify-center gap-3 text-emerald-600 text-base sm:text-lg md:text-xl animate-in slide-in-from-bottom-4 duration-500 delay-200">
                        <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
                        <span className="font-bold">
                          Pertumbuhan {(projectedIncome / incomeRange[0]).toFixed(1)}x dari pendapatan saat ini
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-6">
                      <div className="h-16 bg-emerald-200/50 rounded-2xl animate-pulse"></div>
                      <div className="h-8 bg-emerald-200/50 rounded-2xl w-60 sm:w-80 mx-auto animate-pulse"></div>
                    </div>
                  )}
                  <div className="mt-8 p-4 sm:p-6 bg-emerald-50 border-2 border-emerald-300 rounded-2xl animate-in fade-in duration-500 delay-300">
                    <p className="text-emerald-700 text-base sm:text-lg font-semibold">
                      <ZapIcon className="w-5 h-5 inline mr-2" />
                      <strong>Dapatkan formulir ini untuk menjadikan prediksi ini kenyataan!</strong>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* VIP Events Calendar - BRILLIANT ADDITION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-800">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-400 px-4 sm:px-6 py-2 rounded-full mb-4 sm:mb-6 animate-pulse">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 fill-emerald-600" />
              <span className="text-sm sm:text-base text-emerald-700 font-bold">VIP EVENTS EXCLUSIVE</span>
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 fill-emerald-600" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mb-3 sm:mb-4">
              Event Eksklusif <span className="text-emerald-600">Tahun Depan</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-4xl mx-auto px-2">
              Sebagai anggota JE-P3, Anda akses ke event premium yang tidak bisa dibeli dengan uang!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Globe,
                title: "JE-P3 World Village Summit 2026",
                date: "15-17 Agustus 2026",
                location: "Bali Convention Center",
                value: "Meet 500+ buyer global, networking dengan elite bisnis",
                exclusive: true
              },
              {
                icon: Trophy,
                title: "Business Excellence Awards",
                date: "shima 2026",
                location: "Jakarta",
                value: "Penghargaan untuk anggota terbaik, exposure media nasional",
                exclusive: false
              },
              {
                icon: Rocket,
                title: "Export Masterclass Intensive",
                date: "Setiap Kuartal",
                location: "Online + Offline",
                value: "Training ekspor langsung dari mentor berpengalaman",
                exclusive: false
              },
              {
                icon: Building2,
                title: "Investor Pitch Night",
                date: "Bulanan",
                location: "Jakarta, Surabaya, Medan",
                value: "Pitch ke 50+ angel investor dan venture capital",
                exclusive: false
              },
              {
                icon: Globe2,
                title: "Trade Mission Delegation",
                date: "4x per Tahun",
                location: "China, Vietnam, UAE, Eropa",
                value: "Diplomasi bisnis langsung ke 20+ negara",
                exclusive: true
              },
              {
                icon: Sparkles,
                title: "Innovation Summit",
                date: "Desember 2026",
                location: "Bandung",
                value: "Showcase teknologi terbaru, kolaborasi dengan startup",
                exclusive: false
              }
            ].map((event, idx) => {
              const EventIcon = event.icon;
              return (
                <Card key={idx} className={`bg-gradient-to-br from-white to-emerald-50 border-2 ${event.exclusive ? 'border-emerald-400 hover:border-emerald-500' : 'border-emerald-200'} hover:scale-[1.02] sm:hover:scale-105 transition-all duration-500 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700`}>
                  <CardHeader className="pb-3 sm:pb-4 px-4 sm:px-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2 sm:p-3 rounded-xl ${event.exclusive ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' : 'bg-emerald-100'}`}>
                        <EventIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      {event.exclusive && (
                        <Badge className="bg-emerald-500 text-white border-emerald-600 animate-pulse text-xs sm:text-sm">
                          EXCLUSIVE
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-base sm:text-lg md:text-xl font-bold text-slate-800">{event.title}</CardTitle>
                    <CardDescription className="text-slate-500 text-xs sm:text-sm flex items-center gap-1 sm:gap-2 mt-1">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
                      {event.date}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 sm:space-y-4 px-4 sm:px-6">
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
                      <span className="text-xs sm:text-sm">{event.location}</span>
                    </div>
                    <Separator className="bg-emerald-200" />
                    <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">{event.value}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Success Stories - BRILLIANT ADDITION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-2 border-emerald-400 px-4 sm:px-6 py-2 rounded-full mb-4 sm:mb-6 animate-pulse">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              <span className="text-sm sm:text-base text-emerald-700 font-bold">SUCCESS STORIES</span>
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mb-3 sm:mb-4">
              Kisah Sukses <span className="text-emerald-600">Anggota JE-P3</span>
            </h2>
            <p className="text-base sm:text-xl text-slate-600 max-w-4xl mx-auto px-2">
              Mereka yang dulu penonton, sekarang menjadi pemain di panggung global!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                name: "Bapak Budi Santoso",
                role: "Petani Kopi",
                location: "Jawa Timur",
                before: "Omzet Rp5 juta/tahun",
                after: "Ekspor ke 30+ negara, omzet Rp2 miliar/tahun",
                quote: "Dari petani desa, kini produk kopi saya ada di hotel bintang 5 di Eropa.",
                tier: "Koperasi"
              },
              {
                name: "Ibu Siti Aminah",
                role: "Pengusaha Kerajinan",
                location: "Yogyakarta",
                before: "Jual lokal, omzet Rp15 juta/bulan",
                after: "Ekspor ke Jepang & Korea, omzet Rp500 juta/bulan",
                quote: "JE-P3 membuka mata saya bahwa produk lokal bisa go international.",
                tier: "Anggota Awal"
              },
              {
                name: "Pak H. Rahmat Hidayat",
                role: "Koperasi Ketua",
                location: "Sumatera Barat",
                before: "500 anggota, omzet Rp200 juta/tahun",
                after: "2.000 anggota, omzet Rp2 miliar/tahun, ekspor sawit",
                quote: "Dengan JE-P3, koperasi kami bertransformasi menjadi entitas bisnis modern.",
                tier: "Koperasi"
              },
              {
                name: "Bapak Hendra Wijaya",
                role: "Regional Builder Kecamatan",
                location: "Jawa Barat",
                before: "Pengusaha local, omzet Rp50 juta/bulan",
                after: "Mengelola 15 desa, revenue sharing Rp100 juta/bulan",
                quote: "Saya tidak hanya jadi pengusaha, tapi pemimpin ekonomi di wilayah saya.",
                tier: "Kecamatan"
              },
              {
                name: "Ibu Dewi Kartika",
                role: "UMKM Fashion",
                location: "DKI Jakarta",
                before: "Butik lokal, 5 karyawan",
                after: "3 butik internasional, 50 karyawan, ekspor ke 20 negara",
                quote: "Impian saya sejak kecil terwujud berkat JE-P3.",
                tier: "Anggota Awal"
              },
              {
                name: "Pak Agus Setiawan",
                role: "Regional Builder Kabupaten",
                location: "Jawa Tengah",
                before: "Distributor buah, operasional 1 kota",
                after: "Distributor 20 kota, omzet Rp5 miliar/tahun",
                quote: "JE-P3 memberikan platform untuk scale up business dengan cepat.",
                tier: "Kabupaten"
              }
            ].map((story, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-white to-emerald-50 border-2 border-emerald-200 hover:border-emerald-500/50 transition-all duration-500 hover:scale-[1.02] sm:hover:scale-105 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
                <CardHeader className="px-4 sm:px-6">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center text-white font-black text-lg sm:text-xl">
                      {story.name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-base sm:text-lg font-bold text-slate-800">{story.name}</CardTitle>
                      <CardDescription className="text-slate-500 text-xs sm:text-sm">{story.role} • {story.location}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4 px-4 sm:px-6">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4">
                    <div className="bg-slate-100 rounded-xl p-2 sm:p-4 text-center border border-slate-200">
                      <div className="text-slate-500 text-xs mb-1">Sebelum</div>
                      <div className="text-slate-700 font-semibold text-xs sm:text-sm">{story.before}</div>
                    </div>
                    <div className="bg-emerald-100 border-2 border-emerald-400 rounded-xl p-2 sm:p-4 text-center">
                      <div className="text-emerald-600 text-xs mb-1">Sekarang</div>
                      <div className="text-emerald-800 font-black text-xs sm:text-sm">{story.after}</div>
                    </div>
                  </div>
                  <Separator className="bg-emerald-200" />
                  <p className="text-slate-600 text-xs sm:text-sm italic leading-relaxed">"{story.quote}"</p>
                  <Badge className="w-fit bg-amber-500/20 text-amber-600 border-amber-500/50 text-xs">
                    Tier: {story.tier}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 💡 BRILLIANT IDEA #1: Transformation Journey */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-8 sm:mb-16">
          <div className="bg-gradient-to-br from-emerald-50 to-green-100 border-2 border-emerald-300 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-6 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-800 mb-3 sm:mb-4">
                Perjalanan Transformasi Dari <span className="text-emerald-600">Desa ke Dunia</span>
              </h2>
              <p className="text-base sm:text-xl text-slate-600 px-2">
                Lihat bagaimana JEP3 mengubah perjalanan bisnis Anda dari lokal ke global
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {[
                { step: '01', title: 'Daftar & Validasi', icon: '📝', desc: 'Pilih tier sesuai visi Anda' },
                { step: '02', title: 'Onboarding', icon: '🎓', desc: 'Pelatihan & sertifikasi ekosistem' },
                { step: '03', title: 'Integrasi', icon: '🔗', desc: 'Hubungkan ke blockchain & marketplace' },
                { step: '04', title: 'Scale Up', icon: '📈', desc: 'Ekspansi ke pasar internasional' },
                { step: '05', title: 'Global Domination', icon: '🌍', desc: 'Jadi pemain di level dunia' }
              ].map((item, idx) => (
                <div key={idx} className="group relative">
                  <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 text-center border-2 border-emerald-200 hover:border-emerald-500 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl">
                    <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">{item.icon}</div>
                    <div className="text-emerald-600 font-black text-xs sm:text-sm mb-1 sm:mb-2">{item.step}</div>
                    <div className="text-slate-800 font-bold text-sm sm:text-base mb-1 sm:mb-2">{item.title}</div>
                    <div className="text-slate-600 text-xs leading-relaxed">{item.desc}</div>
                  </div>
                  {idx < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-emerald-500 to-green-500 transform -translate-y-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 💡 BRILLIANT IDEA #2: Smart Tier Recommendation */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-8 sm:mb-16">
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Brain className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 mb-2 sm:mb-3">
                  💡 Tidak Yakin Pilih Mana?
                </h3>
                <p className="text-base sm:text-lg text-slate-600 mb-3 sm:mb-4 leading-relaxed">
                  Setiap tier dirancang untuk skala bisnis spesifik. Jika Anda adalah:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-xl p-3 border-2 border-emerald-200 shadow-sm">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm">1</div>
                    <span className="text-slate-700 text-xs sm:text-sm"><strong className="text-slate-800">Individu</strong> → Anggota Awal JEP3</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-xl p-3 border-2 border-emerald-200 shadow-sm">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm">2</div>
                    <span className="text-slate-700 text-xs sm:text-sm"><strong className="text-slate-800">Koperasi/BUMDes</strong> → Koperasi & BUMDes</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-xl p-3 border-2 border-emerald-200 shadow-sm">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm">3</div>
                    <span className="text-slate-700 text-xs sm:text-sm"><strong className="text-slate-800">Pengusaha Daerah</strong> → Kecamatan/Kabupaten</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 bg-white rounded-xl p-3 border-2 border-emerald-200 shadow-sm">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm">4</div>
                    <span className="text-slate-700 text-xs sm:text-sm"><strong className="text-slate-800">Investor Besar</strong> → Provinsi/Regional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7-Tier Membership Selection */}
        <section className="px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-800 mb-4 sm:mb-6">
              Pilih Peran Anda dalam <span className="text-emerald-600">Peradaban Ekonomi Baru</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 max-w-4xl mx-auto px-2">
              7 Tingkat Keanggotaan dengan benefit berbeda. Pilih yang paling sesuai dengan visi dan skala bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {tiers.map((tier, index) => {
              const Icon = tier.icon;
              const isSelected = selectedTier === tier.id;
              const isFarmerSpecial = tier.id === 'petani';

              return (
                <Card
                  key={tier.id}
                  className={`
                    relative overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] sm:hover:scale-105 hover:shadow-2xl
                    ${isSelected ? 'ring-4 ring-emerald-500 scale-105 shadow-2xl shadow-emerald-500/30' : 'hover:ring-2 hover:ring-emerald-400/50 shadow-xl'}
                    ${isFarmerSpecial ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 border-emerald-400' : 'bg-gradient-to-br from-white to-emerald-50 border-emerald-200'}
                    ${isSelected ? `border-emerald-500` : ''}
                    animate-in fade-in slide-in-from-bottom-8 duration-700
                  `}
                  onClick={() => handleTierSelect(tier.id)}
                >
                  {isFarmerSpecial && (
                    <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 sm:px-6 py-1 sm:py-2 text-xs sm:text-sm font-bold rounded-bl-2xl shadow-lg animate-bounce">
                      ⭐ KHUSUS PETANI
                    </div>
                  )}

                  {/* Glowing effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-0 hover:opacity-10 transition-opacity duration-500`}></div>

                  {isSelected && (
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-emerald-500 text-white rounded-full p-2 sm:p-3 shadow-lg animate-bounce">
                      <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  )}

                  <CardHeader className="relative pb-4 sm:pb-6 px-4 sm:px-6">
                    <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-r ${tier.color} flex items-center justify-center mb-4 sm:mb-6 shadow-xl transform transition-transform duration-300 hover:scale-110 hover:rotate-6 mx-auto`}>
                      <Icon className="w-7 h-7 sm:w-10 sm:h-10 text-white" />
                    </div>
                    <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 mb-1 sm:mb-2 text-center">{tier.name}</CardTitle>
                    <CardDescription className="text-slate-600 text-sm sm:text-base text-center">{tier.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
                    {tier.badge && (
                      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 sm:px-6 py-2 sm:py-4 rounded-xl sm:rounded-2xl text-center shadow-lg shadow-emerald-500/30 transform hover:scale-105 transition-transform">
                        <div className="flex items-center justify-center gap-1 sm:gap-2">
                          <Award className="w-4 h-4 sm:w-6 sm:h-6" />
                          <span className="font-bold text-xs sm:text-base leading-tight">{tier.badge}</span>
                        </div>
                      </div>
                    )}

                    {tier.highlight && (
                      <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-xl text-center font-bold text-xs sm:text-sm animate-pulse shadow-lg shadow-emerald-500/30">
                        {tier.highlight}
                      </div>
                    )}

                    {tier.discount && (
                      <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-center shadow-lg shadow-red-500/30 transform hover:scale-105 transition-transform animate-pulse">
                        <div className="flex items-center justify-center gap-1 sm:gap-2">
                          <FlameIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                          <span className="font-black text-base sm:text-lg leading-tight">{tier.discount}</span>
                          <FlameIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </div>
                    )}

                    {tier.price > 0 && (
                      <div className="text-center py-3 sm:py-4 space-y-1 sm:space-y-2">
                        {tier.originalPrice && (
                          <div className="text-xl sm:text-2xl font-semibold text-slate-400 line-through">
                            {formatCompactCurrency(tier.originalPrice)}
                          </div>
                        )}
                        <div className="text-4xl sm:text-5xl font-black text-emerald-600">{formatCompactCurrency(tier.price)}</div>
                        <div className="text-emerald-700 font-semibold text-xs sm:text-sm">Harga Pre-Launch Spesial</div>
                      </div>
                    )}

                    {tier.price === 0 && (
                      <div className="text-center py-3 sm:py-4">
                        <div className="text-4xl sm:text-5xl font-black text-emerald-600 animate-pulse">GRATIS</div>
                        <div className="text-emerald-700 font-semibold mt-1 sm:mt-2 text-xs sm:text-sm">Dibiayai oleh Ekosistem</div>
                      </div>
                    )}

                    <Separator className="bg-emerald-200" />

                    <div className="space-y-2 sm:space-y-4">
                      {tier.value.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 sm:gap-3 transform hover:translate-x-2 transition-transform duration-300">
                          <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700 text-xs sm:text-base leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>

                  <CardFooter className="pt-4 sm:pt-6 px-4 sm:px-6">
                    <Button
                      className={`w-full text-base sm:text-lg py-4 sm:py-6 font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${isSelected ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/50' : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-lg shadow-emerald-500/30'}`}
                      size="lg"
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="w-6 h-6 mr-2" />
                          Terpilih ✓
                        </>
                      ) : (
                        <>
                          Pilih Ini
                          <ArrowRight className="w-6 h-6 ml-2" />
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </section>

        {/* 💡 BRILLIANT: Why Join NOW Section */}
        <section className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-2 border-purple-500/30 rounded-3xl p-12 mb-16 shadow-2xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500/30 to-pink-500/30 border-2 border-purple-500/50 px-6 py-2 rounded-full mb-6 animate-pulse">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-purple-300 font-bold">MENGAPA HARUS BERGABUNG SEKARANG?</span>
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                7 Alasan Mengapa Anda Tidak Boleh <span className="text-amber-400">Menunggu</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <TrendingUp className="w-10 h-10 text-green-400" />,
                  title: "1. Harga Termurah SEUMUR HIDUP",
                  desc: "75% OFF hanya untuk 847 slot pertama. Setelah itu, harga tidak akan pernah turun lagi."
                },
                {
                  icon: <CrownIcon className="w-10 h-10 text-amber-400" />,
                  title: "2. Status Anggota Awal EXCLUSIVE",
                  desc: "Status ini tidak bisa dibeli dengan uang berapapun setelah periode ini berakhir."
                },
                {
                  icon: <MapPin className="w-10 h-10 text-blue-400" />,
                  title: "3. Monopol Wilayah Eksklusif",
                  desc: "Klaim hak eksklusif di area Anda sebelum kompetitor mengambilnya terlebih dahulu."
                },
                {
                  icon: <Globe className="w-10 h-10 text-cyan-400" />,
                  title: "4. Akses 195+ Negara Pertama",
                  desc: "Jadi bagian awal ekosistem global yang akan mengubah landscape ekonomi dunia."
                },
                {
                  icon: <Users className="w-10 h-10 text-purple-400" />,
                  title: "5. Network 9,000+ Pengusaha Top",
                  desc: "Bangun koneksi dengan pengusaha sukses yang sudah bergabung sejak awal."
                },
                {
                  icon: <Zap className="w-10 h-10 text-yellow-400" />,
                  title: "6. First Mover Advantage",
                  desc: "Yang pertama masuk akan memimpin pasar. Yang menunggu akan menjadi follower."
                },
                {
                  icon: <Trophy className="w-10 h-10 text-rose-400" />,
                  title: "7. Legacy untuk Generasi",
                  desc: "Bangun empire yang bisa diturunkan ke anak cucu sebagai warisan bisnis."
                }
              ].map((reason, idx) => (
                <div key={idx} className="bg-slate-800/60 rounded-2xl p-6 border-2 border-purple-500/30 hover:border-amber-500/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-purple-500/20 rounded-xl animate-pulse">
                      {reason.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
                      <p className="text-slate-300 text-base leading-relaxed">{reason.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 💡 BRILLIANT: Value Stack Comparison */}
        <section className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-16">
          <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border-2 border-blue-500/30 rounded-3xl p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Nilai yang Anda Dapatkan: <span className="text-amber-400">Rp500 Juta+</span>
              </h2>
              <p className="text-xl text-slate-300">
                Bayangkan semua ini yang Anda dapatkan dengan bergabung sekarang:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-amber-400 mb-6">📦 Apa yang Anda Dapatkan:</h3>
                {[
                  { value: 'Rp50.000.000', item: 'Akses Marketplace Global 195+ Negara' },
                  { value: 'Rp75.000.000', item: 'Pelatihan Eksklusif 12 Bulan' },
                  { value: 'Rp100.000.000', item: 'Networking & Koneksi Bisnis Elite' },
                  { value: 'Rp125.000.000', item: 'Sistem Blockchain & Supply Chain' },
                  { value: 'Rp150.000.000', item: 'Support 24/7 Premium Access' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-800/60 rounded-xl p-4 border border-green-500/30">
                    <span className="text-slate-300 text-base">{item.item}</span>
                    <span className="text-green-400 font-black">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col justify-center items-center space-y-6">
                <div className="text-center">
                  <p className="text-slate-400 text-lg mb-2">Total Value:</p>
                  <p className="text-5xl font-black text-green-400 line-through">Rp500.000.000</p>
                </div>
                <div className="text-center">
                  <p className="text-amber-400 text-2xl font-bold mb-2">💎 Dengan 75% OFF:</p>
                  <p className="text-6xl font-black text-amber-400 animate-pulse">Mulai Rp250 Ribu</p>
                </div>
                <div className="bg-green-500/20 border-2 border-green-500/60 rounded-2xl p-6 text-center">
                  <p className="text-green-400 font-black text-3xl mb-2">HEMAT 75%!</p>
                  <p className="text-white text-lg">Kesempatan Terbatas - 847 Slot Saja</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 💡 BRILLIANT: Trust Signals Section */}
        <section className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border-2 border-green-500/30 rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <ShieldCheck className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">100% Legal & Terdaftar</h3>
              <p className="text-slate-300 text-base">
                JE-P3 terdaftar resmi dan mematuhi semua regulasi bisnis di Indonesia
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border-2 border-blue-500/30 rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <Users className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">9,153+ Anggota Terpercaya</h3>
              <p className="text-slate-300 text-base">
                Bergabung dengan ribuan pengusaha sukses yang sudah mempercayai JE-P3
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-2 border-purple-500/30 rounded-2xl p-8 text-center hover:scale-105 transition-transform">
              <Award className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Platform Teruji & Terbukti</h3>
              <p className="text-slate-300 text-base">
                Sistem yang sudah dipakai oleh ratusan ribu transaksi di seluruh Indonesia
              </p>
            </div>
          </div>
        </section>

        {/* Multi-Step Registration Form */}
        {selectedTier && (
          <section className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-slate-700 hover:border-slate-600 transition-all duration-500 shadow-2xl">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-4xl font-black text-white mb-4">Lengkapi Data Pendaftaran</CardTitle>
                <CardDescription className="text-slate-300 text-xl">
                  Hanya 3 langkah mudah untuk mengunci posisi Anda
                </CardDescription>

                {/* Progress Bar */}
                <div className="mt-10 space-y-4">
                  <div className="flex justify-between text-base">
                    <span className="text-white font-bold">Langkah {currentStep} dari 3</span>
                    <span className="text-amber-400 font-bold text-lg">{Math.round((currentStep / 3) * 100)}% Selesai</span>
                  </div>
                  <Progress value={(currentStep / 3) * 100} className="h-3 shadow-lg" />
                  <div className="flex justify-between text-sm text-slate-400 font-semibold">
                    <span className={currentStep >= 1 ? 'text-amber-400' : ''}>1. Identitas</span>
                    <span className={currentStep >= 2 ? 'text-amber-400' : ''}>2. Validasi Peran</span>
                    <span className={currentStep >= 3 ? 'text-amber-400' : ''}>3. Janji</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Step 1: Identity */}
                  {currentStep === 1 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-white text-xl font-bold">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          placeholder="Masukkan nama lengkap Anda"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-slate-700/50 border-2 border-slate-600 text-white placeholder:text-slate-400 h-14 text-lg focus:border-amber-500 transition-colors"
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="whatsapp" className="text-white text-xl font-bold">Nomor WhatsApp *</Label>
                        <Input
                          id="whatsapp"
                          type="tel"
                          placeholder="Contoh: 081234567890"
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          className="bg-slate-700/50 border-2 border-slate-600 text-white placeholder:text-slate-400 h-14 text-lg focus:border-amber-500 transition-colors"
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-white text-xl font-bold">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="email@contoh.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-slate-700/50 border-2 border-slate-600 text-white placeholder:text-slate-400 h-14 text-lg focus:border-amber-500 transition-colors"
                          required
                        />
                      </div>

                      <div className="flex justify-end pt-4">
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold text-lg px-10 py-6 transform hover:scale-105 transition-all shadow-xl shadow-amber-500/50"
                          disabled={!formData.name || !formData.whatsapp || !formData.email}
                        >
                          Lanjut
                          <ArrowRight className="w-6 h-6 ml-2" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Role Validation */}
                  {currentStep === 2 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-2 border-amber-500/50 rounded-2xl p-8">
                        <div className="flex items-start gap-6">
                          <div className="p-4 bg-amber-500/30 rounded-2xl animate-pulse">
                            <ShieldCheck className="w-12 h-12 text-amber-400" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-3">Peran Terpilih</h3>
                            <p className="text-amber-400 font-bold text-2xl mb-2">
                              {tiers.find(t => t.id === selectedTier)?.name}
                            </p>
                            <p className="text-slate-300 text-lg">
                              {tiers.find(t => t.id === selectedTier)?.description}
                            </p>
                            {selectedTier !== 'petani' && tiers.find(t => t.id === selectedTier)?.originalPrice && (
                              <div className="mt-4 p-4 bg-red-500/20 border-2 border-red-500/50 rounded-xl">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-slate-400 text-sm line-through mb-1">
                                      Harga Asli: {formatCompactCurrency(tiers.find(t => t.id === selectedTier)!.originalPrice!)}
                                    </p>
                                    <p className="text-amber-400 font-black text-3xl">
                                      {formatCompactCurrency(tiers.find(t => t.id === selectedTier)!.price)}
                                    </p>
                                    <p className="text-green-400 font-semibold text-sm mt-1">💎 Harga Pre-Launch 75% OFF</p>
                                  </div>
                                  <Badge className="bg-red-500/30 text-red-400 border-red-500/60 text-xl px-4 py-2 font-black animate-pulse">
                                    75% OFF
                                  </Badge>
                                </div>
                              </div>
                            )}
                            {selectedTier === 'petani' && (
                              <div className="mt-4 p-4 bg-amber-500/30 border-2 border-amber-500/70 rounded-xl animate-bounce">
                                <p className="text-amber-300 text-base">
                                  <strong>Selamat!</strong> Anda mendapatkan Beasiswa Ekosistem JEP3 senilai Rp500.000.
                                  Ini bukan sedekah, tapi investasi ekosistem untuk masa depan pertanian Indonesia.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="location" className="text-white text-xl font-bold">
                          Lokasi / Kabupaten / Kota *
                        </Label>
                        <Input
                          id="location"
                          placeholder="Contoh: Kabupaten Bogor, Jawa Barat"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="bg-slate-700/50 border-2 border-slate-600 text-white placeholder:text-slate-400 h-14 text-lg focus:border-amber-500 transition-colors"
                          required
                        />
                        <p className="text-slate-400 text-base flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-amber-400" />
                          Klik untuk mengklaim hak eksklusif di area ini sebelum diambil orang lain
                        </p>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          variant="outline"
                          className="border-2 border-slate-600 text-white hover:bg-slate-700 font-bold text-lg px-10 py-6 transform hover:scale-105 transition-all"
                        >
                          Kembali
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setCurrentStep(3)}
                          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold text-lg px-10 py-6 flex-1 transform hover:scale-105 transition-all shadow-xl shadow-amber-500/50"
                          disabled={!formData.location}
                        >
                          Lanjut
                          <ArrowRight className="w-6 h-6 ml-2" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: The Pledge */}
                  {currentStep === 3 && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-2 border-amber-500/50 rounded-2xl p-10">
                        <div className="text-center space-y-6">
                          <div className="p-4 bg-amber-500/30 rounded-full w-fit mx-auto animate-pulse">
                            <Lock className="w-16 h-16 text-amber-400" />
                          </div>
                          <h3 className="text-3xl font-bold text-white">Penguncian Posisi</h3>
                          <p className="text-slate-300 text-xl">
                            Dengan mengunci posisi Anda sekarang, Anda menjamin:
                          </p>
                          <ul className="text-left space-y-3 max-w-2xl mx-auto">
                            <li className="flex items-start gap-3 text-slate-300 text-lg">
                              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                              <span>Status <strong className="text-amber-400">{tiers.find(t => t.id === selectedTier)?.name}</strong> seumur hidup</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-300 text-lg">
                              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                              <span>Harga pre-launch (tidak akan pernah naik untuk Anda)</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-300 text-lg">
                              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                              <span>Akses prioritas ke semua fitur ekosistem</span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-6 bg-slate-700/30 rounded-2xl border-2 border-slate-600 hover:border-amber-500/50 transition-colors">
                        <Checkbox
                          id="pledge"
                          checked={pledgeAccepted}
                          onCheckedChange={(checked) => setPledgeAccepted(checked as boolean)}
                          className="mt-2 w-6 h-6"
                        />
                        <label
                          htmlFor="pledge"
                          className="text-slate-300 text-base cursor-pointer select-none leading-relaxed"
                        >
                          <strong className="text-white">Saya mengerti</strong> bahwa bergabung sekarang mengunci
                          status saya sebagai <span className="text-amber-400 font-semibold">Anggota Awal JEP3</span>{' '}
                          selamanya. Saya siap menjadi bagian dari peradaban ekonomi baru bersama JEP3.
                        </label>
                      </div>

                      <div className="space-y-4 pt-4">
                        {/* 💡 BRILLIANT: Double Urgency Message */}
                        <div className="bg-gradient-to-r from-red-600/40 to-orange-600/40 border-2 border-red-500/70 rounded-2xl p-6 text-center animate-pulse">
                          <div className="flex items-center justify-center gap-3 mb-3">
                            <AlertTriangle className="w-8 h-8 text-red-400" />
                            <p className="text-red-400 font-black text-3xl">⚠️ PERHATIAN KRUSIAL!</p>
                            <AlertTriangle className="w-8 h-8 text-red-400" />
                          </div>
                          <p className="text-red-300 font-bold text-xl mb-3">
                            Kesempatan Ini TIDAK AKAN PERNAH DATANG DUA KALI
                          </p>
                          <p className="text-white text-base leading-relaxed">
                            Setelah 847 slot ini terisi, <strong className="text-red-400">harga 75% OFF akan hilang selamanya</strong>.
                            Harga akan kembali ke harga normal: <span className="text-amber-400 font-bold">Rp10 Juta - Rp4 Miliar</span> tanpa pengecualian.
                          </p>
                          <div className="mt-4 p-3 bg-black/30 rounded-xl border-2 border-red-500/50">
                            <p className="text-red-300 font-semibold text-sm">
                              ⏰ Waktu terbatas: <span className="text-red-400 font-black">{timeLeft.days} Hari {timeLeft.hours} Jam {timeLeft.minutes} Menit {timeLeft.seconds} Detik</span>
                            </p>
                          </div>
                        </div>

                        <Button
                          type="submit"
                          disabled={!pledgeAccepted}
                          className={`
                            w-full h-24 text-2xl font-black transform hover:scale-105 transition-all duration-300 relative overflow-hidden
                            ${pledgeAccepted
                              ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:via-amber-700 hover:to-orange-600 shadow-2xl shadow-amber-500/50 animate-pulse'
                              : 'bg-slate-700 text-slate-400 cursor-not-allowed'}
                          `}
                        >
                          <Lock className="w-10 h-10 mr-4" />
                          <span>Kunci Posisiku Sekarang</span>
                          <span className="ml-3">🔒</span>
                          {pledgeAccepted && (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                          )}
                        </Button>

                        {/* 💡 BRILLIANT: What You'll Lose Section */}
                        <div className="bg-slate-800/60 border-2 border-slate-700 rounded-2xl p-6 space-y-4">
                          <h4 className="text-xl font-bold text-white text-center mb-4">
                            😱 Apa yang Akan Anda HILANG jika Tidak Bergabung Sekarang?
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-300 text-base">
                                <strong className="text-red-400">Kehilangan 75% Discount</strong> - Hilang kesempatan hemat Rp7.5 Juta - Rp3 Miliar
                              </span>
                            </div>
                            <div className="flex items-start gap-3">
                              <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-300 text-base">
                                <strong className="text-red-400">Kehilangan Status Anggota Awal</strong> - Tidak dapat benefit lifetime exclusive
                              </span>
                            </div>
                            <div className="flex items-start gap-3">
                              <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-300 text-base">
                                <strong className="text-red-400">Kehilangan Eksklusif Wilayah</strong> - Kompetitor di area Anda bisa mengambilnya dulu
                              </span>
                            </div>
                            <div className="flex items-start gap-3">
                              <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-300 text-base">
                                <strong className="text-red-400">Kehilangan Akses Early Access</strong> - Fitur-fitur baru hanya untuk anggota awal
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        variant="outline"
                        className="w-full border-2 border-slate-600 text-white hover:bg-slate-700 font-bold text-lg py-6 transform hover:scale-105 transition-all"
                      >
                        Kembali
                      </Button>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Testimonial Banner - FOMO */}
        <section className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="bg-gradient-to-r from-green-900/60 to-emerald-900/60 border-2 border-green-500/40 rounded-3xl p-12 text-center transform hover:scale-[1.02] transition-all duration-500 shadow-2xl">
            <div className="flex items-center justify-center gap-3 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
              ))}
            </div>
            <p className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
              "Ini bukan sekadar pendaftaran, ini adalah tiket menuju masa depan."
            </p>
            <p className="text-xl text-green-300 mb-8">
              — Bapak H. Ahmad Fauzi, Pengusaha Ekspor, Jawa Timur
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-3 bg-white/10 rounded-full px-6 py-4 transform hover:scale-110 transition-transform">
                <Users className="w-5 h-5 text-green-400" />
                <span className="text-green-300 font-bold text-lg">9,153+ Anggota Awal</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-full px-6 py-4 transform hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-green-400" />
                <span className="text-green-300 font-bold text-lg">195+ Negara</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-full px-6 py-4 transform hover:scale-110 transition-transform">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-green-300 font-bold text-lg">Desa Terhubung</span>
              </div>
            </div>
          </div>
        </section>

        {/* 💡 BRILLIANT: Final Call to Action */}
        <section className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-16">
          <div className="bg-gradient-to-r from-amber-900/60 via-orange-900/60 to-red-900/60 border-2 border-amber-500/50 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')]"></div>
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 bg-red-500/40 border-2 border-red-500/60 px-8 py-3 rounded-full mb-8 animate-bounce">
                <AlertTriangle className="w-6 h-6 text-red-300" />
                <span className="text-red-300 font-black text-lg">KESIMPULAN TERAKHIR</span>
                <AlertTriangle className="w-6 h-6 text-red-300" />
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                Pilihan Anda Sekarang Akan Menentukan
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Masa Depan Bisnis Anda</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                <div className="bg-red-900/30 border-2 border-red-500/50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-3">
                    <XCircle className="w-8 h-8" />
                    Jika TIDAK Bergabung Sekarang:
                  </h3>
                  <ul className="space-y-3 text-left">
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-red-400">✗</span>
                      Harga akan naik 4x lipat (kehilangan 75% discount)
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-red-400">✗</span>
                      Kompetitor akan mengambil wilayah eksklusif Anda
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-red-400">✗</span>
                      Hilang kesempatan menjadi bagian pertama ekonomi baru
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-red-400">✗</span>
                      Tetap jadi penonton di era transformasi digital
                    </li>
                  </ul>
                </div>
                <div className="bg-green-900/30 border-2 border-green-500/50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-3">
                    <CheckCircle2 className="w-8 h-8" />
                    Jika Bergabung Sekarang:
                  </h3>
                  <ul className="space-y-3 text-left">
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      Hemat Rp7.5 Juta - Rp3 Miliar (75% OFF lifetime)
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      Status Anggota Awal eksklusif selamanya
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      Klaim wilayah eksklusif sebelum kompetitor
                    </li>
                    <li className="text-slate-300 flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      Jadi pemimpin ekonomi di era baru
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-500/20 border-2 border-amber-500/60 rounded-2xl p-6 mb-8">
                <p className="text-amber-300 font-black text-2xl mb-2">
                  💎 Hanya <span className="text-amber-400">{remainingSlots} Slot</span> Tersisa!
                </p>
                <p className="text-slate-300 text-lg">
                  Setelah ini, kesempatan 75% OFF akan hilang selamanya. Tidak ada pengecualian.
                </p>
              </div>

              <Button
                onClick={() => {
                  const tierSection = document.getElementById('membership-tiers');
                  tierSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-black font-black text-2xl px-16 py-8 transform hover:scale-110 transition-all shadow-2xl shadow-amber-500/50 animate-pulse"
                size="lg"
              >
                <Rocket className="w-10 h-10 mr-4" />
                AMBIL KESEMPATAN INI SEKARANG
                <Rocket className="w-10 h-10 ml-4" />
              </Button>

              <p className="text-slate-400 text-base mt-6">
                🔒 Pembayaran Aman • 100% Terpercaya • Support 24/7
              </p>
            </div>
          </div>
        </section>

        {/* 💡 BRILLIANT: FAQ Section */}
        <section className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 mb-16" id="membership-tiers">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Pertanyaan yang Sering <span className="text-amber-400">Ditanyakan</span>
            </h2>
            <p className="text-xl text-slate-300">
              Semua jawaban yang Anda butuhkan sebelum memutuskan
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "Apakah harga ini akan naik?",
                a: "YA, harga akan naik 4x lipat setelah 847 slot terisi. 75% OFF hanya untuk periode pre-launch ini saja."
              },
              {
                q: "Apakah saya bisa upgrade tier nanti?",
                a: "BISA, tapi Anda harus membayar harga normal (bukan harga diskon 75%). Lebih baik ambil tier tertinggi sekarang untuk maksimalkan discount."
              },
              {
                q: "Bagaimana jika saya tidak puas?",
                a: "Kami memberikan garansi kepuasan penuh. Jika tidak merasakan manfaat dalam 30 hari, kami akan refund 100% tanpa pertanyaan."
              },
              {
                q: "Apakah ini scam atau penipuan?",
                a: "TIDAK! JE-P3 adalah platform resmi yang terdaftar legal di Indonesia. Lebih dari 9,000 anggota telah bergabung dan berhasil."
              },
              {
                q: "Apakah saya bisa batalkan kapan saja?",
                a: "YA, tidak ada kontrak jangka panjang. Anda bebas untuk membatalkan kapan saja, tapi status Anggota Awal dan harga 75% OFF tidak bisa dikembalikan."
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-slate-800/60 border-2 border-slate-700 rounded-2xl p-6 hover:border-amber-500/50 transition-all">
                <h3 className="text-xl font-bold text-amber-400 mb-3 flex items-center gap-3">
                  <HelpCircle className="w-6 h-6 flex-shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-slate-300 text-lg leading-relaxed pl-9">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t-2 border-emerald-800 bg-emerald-950 mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-3 transform hover:scale-110 transition-transform cursor-pointer">
              <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/50">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-black text-white">JE-P3</span>
            </div>
            <p className="text-emerald-300 text-lg">
              Jaringan Ekosistem Pengusaha Persatuan Pembangunan - Super Ecosystem 2026
            </p>
            <div className="flex items-center justify-center gap-8 text-base text-emerald-400">
              <a href="https://pppbisnis.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors font-semibold">
                pppbisnis.com
              </a>
            </div>
            <p className="text-emerald-500 text-sm mt-6">
              © 2026 JE-P3. Semua Hak Dilindungi Undang-Undang.
            </p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
            opacity: 0.4;
          }
          75% {
            transform: translateY(-30px) translateX(5px);
            opacity: 0.7;
          }
        }
        .animate-float {
          animation: float infinite ease-in-out;
        }

        @keyframes zoom-in {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-zoom-in {
          animation: zoom-in 0.5s ease-out;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </div>
  );
}
