import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Building2,
  AlertTriangle,
  HeartPulse,
  MapPin,
  ChevronRight,
  Banknote,
  FileText,
  Droplets,
  Search,
  Calendar,
  Briefcase,
  Home as HomeIcon,
  Building,
  Phone,
  GraduationCap,
  TreePine,
  Trophy,
  Star,
  ShieldAlert,
  Wind,
  CloudRain,
  Sun,
  CloudSun,
  Cloud,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Key,
  Compass,
  Store,
  Layers,
  CheckCircle2,
  Users
} from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const coreServices = [
  {
    id: 'rentals',
    title: 'Rooms & PGs',
    desc: 'Student & family rentals',
    icon: HomeIcon,
    color: 'text-blue-600',
    bg: 'bg-blue-50 border-blue-100',
    path: '/rentals',
    highlight: true,
    tag: 'Near GIET'
  },
  {
    id: 'home-loan',
    title: 'Home Loan',
    desc: 'Lowest EMI & assistance',
    icon: Banknote,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-emerald-100',
    path: '/home-loan'
  },
  {
    id: 'building-enquiry',
    title: 'Building Plan',
    desc: 'Approval & municipality',
    icon: Building2,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50 border-indigo-100',
    path: '/building-enquiry'
  },
  {
    id: 'emergency',
    title: 'Emergency 24x7',
    desc: 'Police, Fire, Ambulance',
    icon: AlertTriangle,
    color: 'text-red-600',
    bg: 'bg-red-50 border-red-100',
    path: '/emergency'
  },
  {
    id: 'hospitals',
    title: 'Hospitals',
    desc: 'Doctors & healthcare',
    icon: HeartPulse,
    color: 'text-rose-600',
    bg: 'bg-rose-50 border-rose-100',
    path: '/hospitals'
  },
  {
    id: 'blood-donors',
    title: 'Blood Donors',
    desc: 'Emergency blood network',
    icon: Droplets,
    color: 'text-red-500',
    bg: 'bg-red-50 border-red-100',
    path: '/blood-donors'
  },
  {
    id: 'directory',
    title: 'Business Directory',
    desc: 'Shops, services & markets',
    icon: Store,
    color: 'text-amber-600',
    bg: 'bg-amber-50 border-amber-100',
    path: '/directory'
  },
  {
    id: 'schemes',
    title: 'Govt Schemes',
    desc: 'PMAY, Pension, Ration',
    icon: Building,
    color: 'text-cyan-600',
    bg: 'bg-cyan-50 border-cyan-100',
    path: '/government-schemes'
  },
  {
    id: 'colleges',
    title: 'Colleges & GIET',
    desc: 'Higher education institutions',
    icon: GraduationCap,
    color: 'text-teal-600',
    bg: 'bg-teal-50 border-teal-100',
    path: '/colleges'
  },
  {
    id: 'jobs',
    title: 'Local Jobs',
    desc: 'Vacancies & walk-ins',
    icon: Briefcase,
    color: 'text-violet-600',
    bg: 'bg-violet-50 border-violet-100',
    path: '/jobs'
  },
  {
    id: 'explore',
    title: 'Explore Gunupur',
    desc: 'Tourist spots & temples',
    icon: Compass,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-emerald-100',
    path: '/explore'
  },
  {
    id: 'notices',
    title: 'Official Notices',
    desc: 'Civic alerts & updates',
    icon: FileText,
    color: 'text-purple-600',
    bg: 'bg-purple-50 border-purple-100',
    path: '/notices'
  }
];

const quickSearchTags = [
  { label: 'Rooms near GIET', path: '/rentals?search=GIET' },
  { label: 'Hostels & PGs', path: '/rentals' },
  { label: 'Emergency Hotline', path: '/emergency' },
  { label: 'Hospitals', path: '/hospitals' },
  { label: 'Home Loan', path: '/home-loan' },
  { label: 'Blood Donors', path: '/blood-donors' },
  { label: 'Top Businesses', path: '/directory' }
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);
  const [touristPlaces, setTouristPlaces] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [notices, setNotices] = useState<any[]>([]);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [rentals, setRentals] = useState<any[]>([]);
  const [loadingRentals, setLoadingRentals] = useState(true);

  // Hero Slider Auto-rotation: smooth 5-second interval
  useEffect(() => {
    if (heroSlides.length <= 1 || isSliderHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides, isSliderHovered]);

  // Main data fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [placesRes, noticesRes, businessesRes, slidesRes, rentalsRes] = await Promise.allSettled([
          axios.get(`${API_URL}/tourist-places`),
          axios.get(`${API_URL}/notices`),
          axios.get(`${API_URL}/businesses`),
          axios.get(`${API_URL}/hero-slides`),
          axios.get(`${API_URL}/rentals?sortBy=newest`)
        ]);

        if (placesRes.status === 'fulfilled' && placesRes.value.data) {
          setTouristPlaces(placesRes.value.data.slice(0, 4));
        }

        if (noticesRes.status === 'fulfilled' && noticesRes.value.data) {
          setNotices(noticesRes.value.data.slice(0, 4));
        }

        if (businessesRes.status === 'fulfilled' && businessesRes.value.data) {
          const topRated = (businessesRes.value.data || [])
            .filter((b: any) => b.isTopRated)
            .sort((a: any, b: any) => (a.index ?? 0) - (b.index ?? 0))
            .slice(0, 5);
          setBusinesses(topRated);
        }

        if (slidesRes.status === 'fulfilled' && slidesRes.value.data) {
          setHeroSlides(slidesRes.value.data || []);
        }

        if (rentalsRes.status === 'fulfilled' && rentalsRes.value.data?.properties) {
          setRentals(rentalsRes.value.data.properties.slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoadingRentals(false);
      }
    };
    fetchData();
  }, []);

  // Live Weather from Open-Meteo
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          'https://api.open-meteo.com/v1/forecast?latitude=19.08&longitude=83.82&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto'
        );
        const data = response.data;

        const parseWeatherCode = (code: number) => {
          if (code === 0) return { text: 'Clear Sky', icon: Sun, color: 'text-amber-500' };
          if (code === 1 || code === 2) return { text: 'Partly Cloudy', icon: CloudSun, color: 'text-amber-400' };
          if (code === 3) return { text: 'Overcast', icon: Cloud, color: 'text-slate-400' };
          if (code >= 51 && code <= 67) return { text: 'Light Rain', icon: CloudRain, color: 'text-blue-500' };
          if (code >= 80 && code <= 99) return { text: 'Rain Showers', icon: CloudRain, color: 'text-blue-600' };
          return { text: 'Clear', icon: Sun, color: 'text-amber-500' };
        };

        const weatherInfo = parseWeatherCode(data.current?.weather_code ?? 0);

        setWeather({
          location: { name: 'Gunupur', region: 'Rayagada, Odisha' },
          current: {
            temp_c: Math.round(data.current.temperature_2m),
            condition: weatherInfo.text,
            Icon: weatherInfo.icon,
            iconColor: weatherInfo.color,
            humidity: data.current.relative_humidity_2m,
            wind_kph: Math.round(data.current.wind_speed_10m),
            precip_mm: data.current.precipitation
          }
        });
      } catch (error) {
        console.error('Error fetching weather:', error);
        setWeather({
          location: { name: 'Gunupur', region: 'Rayagada, Odisha' },
          current: {
            temp_c: 28,
            condition: 'Clear Sky',
            Icon: Sun,
            iconColor: 'text-amber-500',
            humidity: 62,
            wind_kph: 12,
            precip_mm: 0
          }
        });
      } finally {
        setLoadingWeather(false);
      }
    };
    fetchWeather();
  }, []);

  const WeatherIconComponent = weather?.current?.Icon || Sun;

  return (
    <div className="space-y-10 py-4 px-4 sm:px-6 md:px-0 max-w-6xl mx-auto">
      <Helmet>
        <title>My Gunupur - Gunupur City Portal | Services, Rentals & Citizen Hub</title>
        <meta
          name="description"
          content="My Gunupur is the official citizen portal for Gunupur, Odisha. Find verified student rental rooms near GIET, local businesses, emergency contacts, home loans, and civic updates."
        />
      </Helmet>

      {/* Hero Slider Section */}
      {heroSlides.length > 0 && (
        <section
          className="relative rounded-3xl overflow-hidden shadow-md h-64 sm:h-80 md:h-[420px] bg-slate-900 border border-slate-200/60"
          onMouseEnter={() => setIsSliderHovered(true)}
          onMouseLeave={() => setIsSliderHovered(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={heroSlides[currentSlide]?._id || currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {heroSlides[currentSlide]?.link ? (
                <a
                  href={heroSlides[currentSlide].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={heroSlides[currentSlide].image}
                    alt={heroSlides[currentSlide].title || 'Gunupur Banner'}
                    className="w-full h-full object-cover"
                  />
                </a>
              ) : (
                <img
                  src={heroSlides[currentSlide].image}
                  alt={heroSlides[currentSlide].title || 'Gunupur Banner'}
                  className="w-full h-full object-cover"
                />
              )}
              {/* Subtle dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

              {(heroSlides[currentSlide]?.title || heroSlides[currentSlide]?.subtitle) && (
                <div className="absolute bottom-6 left-6 right-6 z-10 max-w-2xl">
                  {heroSlides[currentSlide]?.title && (
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-md">
                      {heroSlides[currentSlide].title}
                    </h2>
                  )}
                  {heroSlides[currentSlide]?.subtitle && (
                    <p className="text-sm sm:text-base text-slate-200 mt-1.5 font-medium line-clamp-2">
                      {heroSlides[currentSlide].subtitle}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          {heroSlides.length > 1 && (
            <div className="absolute bottom-4 right-6 flex items-center gap-1.5 z-20">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'w-7 bg-white shadow-sm' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Welcoming City Discovery Header */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-800 border border-blue-100 rounded-full text-xs font-bold tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Gunupur, Rayagada • Odisha</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Connecting Gunupur Citizens, Students & Local Businesses
          </h1>

          <p className="text-slate-600 text-sm sm:text-base font-normal leading-relaxed">
            Your trusted local gateway for verified rental rooms near GIET University, healthcare, 24x7 emergency contacts, home loans, and municipal services.
          </p>

          {/* Interactive Search Bar */}
          <div className="pt-2">
            <div
              onClick={() => navigate('/services')}
              className="group flex items-center bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-blue-400 rounded-2xl px-4 py-3.5 shadow-sm transition-all duration-200 cursor-pointer"
            >
              <Search className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors mr-3 flex-shrink-0" />
              <span className="text-sm font-medium text-slate-400 group-hover:text-slate-600 flex-1">
                Search rentals, hospitals, schools, police, businesses...
              </span>
              <span className="hidden sm:inline-block px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                Explore Services ↵
              </span>
            </div>

            {/* Quick Search Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-1">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" /> Popular:
              </span>
              {quickSearchTags.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(tag.path)}
                  className="px-3 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-transparent rounded-full text-xs font-medium text-slate-600 transition-colors"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live City Pulse (Weather & 24/7 SOS Hotline) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Live Weather Card */}
        <div
          onClick={() => navigate('/weather')}
          className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Gunupur Weather
              </div>
              <span className="text-xs font-semibold text-blue-600 flex items-center gap-0.5">
                5-Day Forecast <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                {loadingWeather ? (
                  <div className="h-10 w-24 bg-slate-100 rounded-xl animate-pulse" />
                ) : (
                  <>
                    <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                      {weather?.current?.temp_c ?? 28}°C
                    </div>
                    <p className="text-sm font-semibold text-slate-600 mt-1">
                      {weather?.current?.condition ?? 'Clear Sky'} • Gunupur, Odisha
                    </p>
                  </>
                )}
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <WeatherIconComponent className={`w-12 h-12 ${weather?.current?.iconColor || 'text-amber-500'}`} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-5 mt-4 border-t border-slate-100 text-center text-xs">
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-medium block text-[11px]">Humidity</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{weather?.current?.humidity ?? 62}%</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-medium block text-[11px]">Wind</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{weather?.current?.wind_kph ?? 12} km/h</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-medium block text-[11px]">Precipitation</span>
              <span className="text-slate-800 font-bold mt-0.5 block">{weather?.current?.precip_mm ?? 0} mm</span>
            </div>
          </div>
        </div>

        {/* 24/7 SOS Emergency Card */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-red-600 uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                24/7 Emergency Helplines
              </div>
              <button
                onClick={() => navigate('/emergency')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-0.5"
              >
                All Contacts <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:100"
                className="p-3 bg-red-50/70 hover:bg-red-100/70 border border-red-100 rounded-2xl flex items-center gap-3 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-900 block">Police</span>
                  <span className="text-[11px] font-bold text-red-700">Dial 100</span>
                </div>
              </a>

              <a
                href="tel:108"
                className="p-3 bg-rose-50/70 hover:bg-rose-100/70 border border-rose-100 rounded-2xl flex items-center gap-3 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-900 block">Ambulance</span>
                  <span className="text-[11px] font-bold text-rose-700">Dial 108</span>
                </div>
              </a>

              <a
                href="tel:101"
                className="p-3 bg-amber-50/70 hover:bg-amber-100/70 border border-amber-100 rounded-2xl flex items-center gap-3 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-900 block">Fire Service</span>
                  <span className="text-[11px] font-bold text-amber-700">Dial 101</span>
                </div>
              </a>

              <a
                href="tel:7735706860"
                className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl flex items-center gap-3 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-700 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-slate-900 block">Swarga Ratha</span>
                  <span className="text-[11px] font-bold text-slate-600">7735706860</span>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Gunupur Police Station: 06857-220022</span>
            <span className="font-semibold text-emerald-600">Instant Help</span>
          </div>
        </div>
      </section>

      {/* FEATURED RENTALS SECTION (TOP PRIORITY HIGHLIGHT) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold mb-2">
              <HomeIcon className="w-3.5 h-3.5 text-blue-600" />
              <span>Student & Family Accommodation</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Verified Rental Rooms & PGs in Gunupur
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Direct owner listings with zero brokerage. Perfect for GIET University students, faculty & newcomers.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/owner/login')}
              className="px-3.5 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              List Property
            </button>
            <button
              onClick={() => navigate('/rentals')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              Browse All Rentals <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Rentals Cards Grid */}
        {loadingRentals ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 animate-pulse">
                <div className="h-40 bg-slate-100 rounded-xl" />
                <div className="h-4 bg-slate-100 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : rentals.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-3">
            <HomeIcon className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">Explore Rooms & PGs for Rent</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Looking for student rooms near GIET University, Gobriguda, or Gunupur main town? Check out our verified rental portal.
            </p>
            <button
              onClick={() => navigate('/rentals')}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-sm hover:bg-blue-700"
            >
              Open Rental Directory
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {rentals.map((prop) => {
              const cleanWhatsapp = (prop.contactWhatsapp || prop.contactPhone || '').replace(/\D/g, '');
              const whatsappUrl = `https://wa.me/91${cleanWhatsapp}?text=${encodeURIComponent(
                `Hello! I saw your rental listing "${prop.title}" on MyGunupur. Is it currently available?`
              )}`;

              return (
                <div
                  key={prop._id}
                  onClick={() => navigate(`/rentals/${prop._id}`)}
                  className="bg-white border border-slate-200/90 hover:border-blue-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    {/* Cover Image & Badges */}
                    <div className="relative aspect-[16/11] bg-slate-100 overflow-hidden">
                      <img
                        src={prop.coverImage || '/placeholder-room.jpg'}
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e: any) => {
                          e.target.src =
                            'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80';
                        }}
                      />
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold rounded-md">
                          {prop.propertyType}
                        </span>
                        {prop.furnishingStatus && (
                          <span className="px-2 py-0.5 bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] font-bold rounded-md">
                            {prop.furnishingStatus}
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg shadow-sm">
                        <span className="text-xs font-extrabold text-blue-900">
                          ₹{prop.monthlyRent.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">/mo</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-3.5 space-y-2">
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 line-clamp-1 leading-snug">
                        {prop.title}
                      </h3>

                      <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                        <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{prop.locality}</span>
                      </div>

                      {prop.amenities && prop.amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {prop.amenities.slice(0, 2).map((a: string) => (
                            <span
                              key={a}
                              className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-600 text-[9px] font-medium rounded"
                            >
                              {a}
                            </span>
                          ))}
                          {prop.amenities.length > 2 && (
                            <span className="text-[9px] text-slate-400 font-semibold self-center">
                              +{prop.amenities.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Card Action */}
                  <div className="p-3 pt-0 border-t border-slate-50 flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(whatsappUrl, '_blank');
                      }}
                      className="flex-1 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/70 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/rentals/${prop._id}`);
                      }}
                      className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-colors"
                    >
                      View
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Essential City Services Grid */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Essential City Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Quick access to government schemes, housing, healthcare, and education
            </p>
          </div>
          <button
            onClick={() => navigate('/services')}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            All Services <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {coreServices.map((service) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={service.id}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(service.path)}
                className="bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-4 text-left shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group relative overflow-hidden"
              >
                {service.highlight && (
                  <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-black rounded uppercase">
                    {service.tag}
                  </span>
                )}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${service.bg}`}>
                  <Icon className={`w-5 h-5 ${service.color}`} />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-1 mt-0.5">
                    {service.desc}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Official City Notices & Announcements */}
      {notices.length > 0 && (
        <section className="bg-amber-50/60 border border-amber-200/60 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-600" />
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Official Updates & Public Notices
              </h2>
            </div>
            <button
              onClick={() => navigate('/notices')}
              className="text-xs font-bold text-amber-800 hover:underline flex items-center gap-0.5"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notices.map((notice) => (
              <div
                key={notice._id}
                onClick={() => navigate('/notices')}
                className="bg-white p-3.5 rounded-2xl border border-amber-100/80 shadow-sm hover:shadow hover:border-amber-300 transition-all cursor-pointer flex items-start gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                    {notice.title}
                  </h4>
                  {notice.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {notice.description}
                    </p>
                  )}
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block">
                    {notice.date ? new Date(notice.date).toLocaleDateString('en-IN') : 'Recent Announcement'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Top Rated Local Businesses */}
      {businesses.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Top Rated Local Businesses
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Popular shops, eateries, hardware & services in Gunupur
              </p>
            </div>
            <button
              onClick={() => navigate('/directory')}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Full Directory <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {businesses.map((business) => (
              <div
                key={business._id || business.id}
                onClick={() => navigate(`/directory/${business._id || business.id}`)}
                className="bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
              >
                <div className="h-28 bg-slate-100 overflow-hidden relative">
                  <img
                    src={business.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'}
                    alt={business.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-md text-[10px] font-black text-amber-600 flex items-center gap-0.5 shadow-sm">
                    <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                    <span>{business.rating || 4.5}</span>
                  </div>
                </div>
                <div className="p-3">
                  <h4 className="text-xs font-extrabold text-slate-900 line-clamp-1 leading-snug">
                    {business.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold truncate mt-0.5">
                    {business.category || 'Local Business'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Explore Gunupur Attractions */}
      {touristPlaces.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Explore Gunupur & Tourism
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Scenic waterfalls, historic temples & regional attractions
              </p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Explore All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {touristPlaces.map((place) => (
              <div
                key={place._id}
                onClick={() => navigate('/explore')}
                className="bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
              >
                <div className="h-44 bg-slate-100 overflow-hidden relative">
                  <img
                    src={place.image}
                    alt={place.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="font-extrabold text-sm drop-shadow">{place.title}</h4>
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="text-xs text-slate-500 font-medium line-clamp-2">
                    {place.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
