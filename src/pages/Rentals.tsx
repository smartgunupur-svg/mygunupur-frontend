import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Home,
  Sparkles,
  ChevronRight,
  Key,
  MessageCircle,
  Phone,
  Filter,
  RotateCcw,
  CheckCircle2,
  Users,
  Bed,
  Bath,
  ArrowUpDown,
  Tag,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PROPERTY_TYPES = [
  'ALL',
  'Single Room',
  'PG',
  'Hostel',
  'Flat / Apartment',
  'Independent House',
];

const TENANT_PREFERENCES = [
  { value: 'ALL', label: 'All Tenants' },
  { value: 'Students', label: 'Students' },
  { value: 'Bachelor (Male)', label: 'Male Bachelors' },
  { value: 'Bachelor (Female)', label: 'Female Bachelors' },
  { value: 'Family', label: 'Family' },
  { value: 'Working Professionals', label: 'Working' },
];

const FURNISHING_OPTIONS = [
  { value: 'ALL', label: 'Any Furnishing' },
  { value: 'Furnished', label: 'Furnished' },
  { value: 'Semi-Furnished', label: 'Semi-Furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
];

const POPULAR_LOCALITIES = [
  'All Gunupur',
  'Gobriguda (Near GIET)',
  'GIET Campus Area',
  'Balaram Nagar',
  'Old Bus Stand',
  'Gunupur Railway Station',
  'Main Road Market',
];

const Rentals: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [properties, setProperties] = useState<any[]>([]);
  const [popularPlaces, setPopularPlaces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState(initialSearch);
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedPlaceId, setSelectedPlaceId] = useState('ALL');
  const [maxDistanceKm, setMaxDistanceKm] = useState('ALL');
  const [priceRange, setPriceRange] = useState('ALL');
  const [preferredTenant, setPreferredTenant] = useState('ALL');
  const [furnishingStatus, setFurnishingStatus] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedPlaceInfo, setSelectedPlaceInfo] = useState<any>(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Fetch popular landmarks
  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await axios.get(`${API_URL}/rentals/popular-places`);
        setPopularPlaces(res.data || []);
      } catch (err) {
        console.error('Error fetching popular places:', err);
      }
    };
    fetchPlaces();
  }, []);

  // Fetch properties based on filters
  useEffect(() => {
    const fetchRentals = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (search.trim()) params.search = search.trim();
        if (selectedType !== 'ALL') params.propertyType = selectedType;
        if (selectedPlaceId !== 'ALL') params.popularPlaceId = selectedPlaceId;
        if (maxDistanceKm !== 'ALL') params.maxDistanceKm = maxDistanceKm;
        if (preferredTenant !== 'ALL') params.preferredTenant = preferredTenant;
        if (furnishingStatus !== 'ALL') params.furnishingStatus = furnishingStatus;

        if (priceRange === 'under3k') params.maxRent = 3000;
        else if (priceRange === '3k-5k') {
          params.minRent = 3000;
          params.maxRent = 5000;
        } else if (priceRange === '5k-8k') {
          params.minRent = 5000;
          params.maxRent = 8000;
        } else if (priceRange === 'above8k') {
          params.minRent = 8000;
        }

        if (sortBy) params.sortBy = sortBy;

        const res = await axios.get(`${API_URL}/rentals`, { params });
        setProperties(res.data?.properties || []);
        setSelectedPlaceInfo(res.data?.selectedPlace);
      } catch (err) {
        console.error('Error fetching rentals:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRentals();
  }, [
    search,
    selectedType,
    selectedPlaceId,
    maxDistanceKm,
    priceRange,
    preferredTenant,
    furnishingStatus,
    sortBy,
  ]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedType('ALL');
    setSelectedPlaceId('ALL');
    setMaxDistanceKm('ALL');
    setPriceRange('ALL');
    setPreferredTenant('ALL');
    setFurnishingStatus('ALL');
    setSortBy('newest');
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedType !== 'ALL' ||
    selectedPlaceId !== 'ALL' ||
    maxDistanceKm !== 'ALL' ||
    priceRange !== 'ALL' ||
    preferredTenant !== 'ALL' ||
    furnishingStatus !== 'ALL' ||
    sortBy !== 'newest';

  return (
    <div className="space-y-6 py-4 px-4 sm:px-6 md:px-0 max-w-6xl mx-auto">
      {/* Modern Accommodation Discovery Header */}
      <section className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">
            <Home className="w-3.5 h-3.5 text-blue-600" />
            <span>Gunupur Rental Accommodation Portal</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Find Rooms, Hostels & PGs for Rent in Gunupur
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
            Verified direct-owner rental listings for GIET University students, faculty, and residents. Zero brokerage, honest rents, and instant WhatsApp enquiry.
          </p>
        </div>

        {/* Integrated Search Bar */}
        <div className="pt-2 max-w-3xl">
          <div className="relative bg-slate-50 border border-slate-200 focus-within:border-blue-500 focus-within:bg-white rounded-2xl p-1.5 flex items-center transition-all shadow-sm">
            <Search className="w-5 h-5 text-slate-400 ml-3 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by locality, area, or college (e.g. Gobriguda, GIET, Balaram Nagar)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-3 pr-3 py-2 text-xs sm:text-sm text-slate-800 font-medium placeholder-slate-400 focus:outline-none bg-transparent"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="px-3 py-1 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Locality Chips */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-0.5">
            <span className="text-[11px] font-bold text-slate-400 mr-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" /> Areas:
            </span>
            {POPULAR_LOCALITIES.map((loc) => {
              const isActive = loc === 'All Gunupur' ? search === '' : search.toLowerCase().includes(loc.toLowerCase().split(' ')[0]);
              return (
                <button
                  key={loc}
                  onClick={() => {
                    if (loc === 'All Gunupur') setSearch('');
                    else setSearch(loc.split(' ')[0]);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Property Type Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {PROPERTY_TYPES.map((type) => {
          const isSelected = selectedType === type;
          return (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {type === 'ALL' ? 'All Accommodations' : type}
            </button>
          );
        })}
      </div>

      {/* Primary & Advanced Filter Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Landmark Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Near Landmark:</span>
            </div>
            <select
              value={selectedPlaceId}
              onChange={(e) => {
                setSelectedPlaceId(e.target.value);
                if (e.target.value === 'ALL') setMaxDistanceKm('ALL');
              }}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none"
            >
              <option value="ALL">Any Landmark in Gunupur</option>
              {popularPlaces.map((place) => (
                <option key={place._id} value={place._id}>
                  📍 Near {place.name} ({place.category})
                </option>
              ))}
            </select>

            {/* Radius Selector */}
            {selectedPlaceId !== 'ALL' && (
              <select
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(e.target.value)}
                className="px-3 py-1.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-xl text-xs font-bold focus:outline-none"
              >
                <option value="ALL">Any Distance</option>
                <option value="1">Within ~1 km</option>
                <option value="2">Within ~2 km</option>
                <option value="5">Within ~5 km</option>
              </select>
            )}
          </div>

          {/* Quick Filters & Sorting Controls */}
          <div className="flex flex-wrap items-center gap-2 justify-end">
            {/* Price Filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="ALL">All Budgets</option>
              <option value="under3k">Under ₹3,000</option>
              <option value="3k-5k">₹3,000 - ₹5,000</option>
              <option value="5k-8k">₹5,000 - ₹8,000</option>
              <option value="above8k">Above ₹8,000</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="newest">Recently Added</option>
              <option value="rent_asc">Rent: Low to High</option>
              <option value="rent_desc">Rent: High to Low</option>
              {selectedPlaceId !== 'ALL' && (
                <option value="nearest">Nearest to Landmark</option>
              )}
            </select>

            {/* Advanced Filters Toggle */}
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                showAdvancedFilters || preferredTenant !== 'ALL' || furnishingStatus !== 'ALL'
                  ? 'bg-blue-50 border-blue-200 text-blue-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>More Filters</span>
            </button>

            {/* Reset Button */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="px-3 py-1.5 text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Advanced Filters */}
        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pt-3 border-t border-slate-100"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {/* Preferred Tenant */}
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                    Preferred Tenant
                  </label>
                  <select
                    value={preferredTenant}
                    onChange={(e) => setPreferredTenant(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                  >
                    {TENANT_PREFERENCES.map((tp) => (
                      <option key={tp.value} value={tp.value}>
                        {tp.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Furnishing Status */}
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                    Furnishing
                  </label>
                  <select
                    value={furnishingStatus}
                    onChange={(e) => setFurnishingStatus(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                  >
                    {FURNISHING_OPTIONS.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Info Note */}
                <div className="flex items-center text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100 sm:col-span-2 md:col-span-1">
                  <span>
                    💡 All properties are verified by MyGunupur administration. Direct contact with owners.
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Landmark Notice Banner if selected */}
      {selectedPlaceInfo && (
        <div className="px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-800 font-medium">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              Showing rentals near <strong>{selectedPlaceInfo.name}</strong> ({selectedPlaceInfo.locality}). Distances are estimated straight-line measurements.
            </span>
          </div>
          <button
            onClick={() => {
              setSelectedPlaceId('ALL');
              setMaxDistanceKm('ALL');
            }}
            className="text-[11px] text-emerald-700 hover:underline font-bold"
          >
            Reset
          </button>
        </div>
      )}

      {/* Results Count Header */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-slate-500">
          Showing <strong className="text-slate-900">{properties.length}</strong> verified rental accommodations in Gunupur
        </span>
      </div>

      {/* Property Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4 animate-pulse">
              <div className="aspect-[16/10] bg-slate-100 rounded-2xl" />
              <div className="h-4 bg-slate-100 rounded w-3/4" />
              <div className="h-3 bg-slate-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 space-y-3">
          <Home className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No properties found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            We couldn't find any approved rentals matching your search criteria. Try resetting filters or searching a different area.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((prop) => {
            const cleanWhatsapp = (prop.contactWhatsapp || prop.contactPhone || '').replace(/\D/g, '');
            const whatsappUrl = `https://wa.me/91${cleanWhatsapp}?text=${encodeURIComponent(
              `Hello! I saw your rental listing "${prop.title}" on MyGunupur. Is it currently available for rent?`
            )}`;

            return (
              <motion.div
                key={prop._id}
                whileHover={{ y: -3 }}
                onClick={() => navigate(`/rentals/${prop._id}`)}
                className="bg-white border border-slate-200/90 hover:border-blue-300 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  {/* Photo & Badges Container */}
                  <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={prop.coverImage || '/placeholder-room.jpg'}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e: any) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80';
                      }}
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-extrabold uppercase rounded-lg">
                        {prop.propertyType}
                      </span>
                      {prop.furnishingStatus && (
                        <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md text-slate-800 text-[10px] font-extrabold rounded-lg shadow-sm">
                          {prop.furnishingStatus}
                        </span>
                      )}
                    </div>

                    {/* Price Tag */}
                    <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-xl shadow-md flex items-baseline gap-1">
                      <span className="text-sm font-black text-blue-900">
                        ₹{prop.monthlyRent.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">/ month</span>
                    </div>

                    {prop.rentNegotiable && (
                      <div className="absolute bottom-3 right-3 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-sm">
                        Negotiable
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-3">
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 line-clamp-1 leading-snug group-hover:text-blue-600 transition-colors">
                        {prop.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{prop.locality}</span>
                      </div>
                    </div>

                    {/* Distance from selected landmark if present */}
                    {prop.distanceKm !== null && prop.nearPlaceName && (
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-[10px] font-bold">
                        <span>📍 Approx. {prop.distanceKm} km from {prop.nearPlaceName}</span>
                      </div>
                    )}

                    {/* Tenant & Room Specs */}
                    <div className="flex items-center gap-3 text-xs text-slate-600 border-t border-b border-slate-100 py-2">
                      <div className="flex items-center gap-1 font-semibold">
                        <Bed className="w-3.5 h-3.5 text-slate-400" />
                        <span>{prop.bedrooms || 1} Bed</span>
                      </div>
                      <div className="flex items-center gap-1 font-semibold">
                        <Bath className="w-3.5 h-3.5 text-slate-400" />
                        <span>{prop.bathrooms || 1} Bath</span>
                      </div>
                      <div className="flex items-center gap-1 font-semibold truncate">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate">{prop.preferredTenant || 'All'}</span>
                      </div>
                    </div>

                    {/* Amenities Chips */}
                    {prop.amenities && prop.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {prop.amenities.slice(0, 3).map((amenity: string) => (
                          <span
                            key={amenity}
                            className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-medium rounded-md"
                          >
                            {amenity}
                          </span>
                        ))}
                        {prop.amenities.length > 3 && (
                          <span className="text-[10px] text-slate-400 font-bold self-center">
                            +{prop.amenities.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Buttons (Direct WhatsApp, Call, View) */}
                <div className="p-4 pt-0 border-t border-slate-50 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(whatsappUrl, '_blank');
                    }}
                    className="flex-1 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </button>

                  <a
                    href={`tel:${prop.contactPhone}`}
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl transition-colors flex items-center justify-center"
                    title="Call Owner"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-600" />
                  </a>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/rentals/${prop._id}`);
                    }}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                  >
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Property Owner Callout Box */}
      <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-slate-800">
        <div className="space-y-2 text-center md:text-left max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-blue-300">
            <Key className="w-3.5 h-3.5" /> Property Owners & Landlords in Gunupur
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Have rooms, hostels, or houses to rent in Gunupur?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Get your rental properties verified and listed directly on MyGunupur. Connect with thousands of GIET University students and residents without any middlemen or brokerage fees.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/owner/login')}
            className="px-5 py-2.5 bg-white text-slate-900 font-bold text-xs sm:text-sm rounded-xl hover:bg-slate-100 transition-all shadow-sm whitespace-nowrap"
          >
            Owner Portal Login
          </button>
        </div>
      </section>
    </div>
  );
};

export default Rentals;
