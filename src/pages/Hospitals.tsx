import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  ArrowLeft, 
  HeartPulse, 
  Phone, 
  MapPin
} from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Hospitals: React.FC = () => {
  const navigate = useNavigate();
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const res = await axios.get(`${API_URL}/hospitals`);
        setHospitals(res.data);
      } catch (error) {
        console.error('Error fetching hospitals:', error);
        setHospitals([
          { _id: 1, name: "District Headquarters Hospital", phone: "9437236270", address: "Hospital Road, Gunupur" },
          { _id: 2, name: "Sai Nursing Home", phone: "9876543210", address: "Near Bus Stand, Gunupur" }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchHospitals();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-50 pb-24">
      <Helmet>
        <title>Hospitals - My Gunupur</title>
        <meta name="description" content="Find all hospitals and medical facilities in Gunupur. Get contact details and call directly for appointments!" />
        <meta property="og:title" content="Hospitals - My Gunupur" />
        <meta property="og:description" content="Find all hospitals and medical facilities in Gunupur. Get contact details and call directly for appointments!" />
        <meta property="og:url" content="https://mygunupur.in/hospitals" />
      </Helmet>
      {/* In-flow Page Header */}
      <div className="flex items-center gap-3 py-4 border-b border-slate-200/80 mb-6">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-slate-100 rounded-xl transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Hospitals & Healthcare</h1>
          <p className="text-xs text-slate-500 font-medium">Medical facilities, clinics & emergency care in Gunupur</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-rose-950 rounded-3xl p-6 sm:p-8 text-white shadow-sm border border-slate-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-600/30 border border-rose-500/40 rounded-2xl flex items-center justify-center flex-shrink-0">
              <HeartPulse className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">Gunupur Healthcare Facilities</h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-0.5">Find government sub-divisional hospitals, clinics, and doctors near you</p>
            </div>
          </div>
        </div>

        {/* Hospitals List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xl font-black text-slate-800 mb-6">Nearby Hospitals</h3>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100 animate-pulse">
                  <div className="h-6 bg-slate-200 rounded w-1/2 mb-3"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {hospitals.map((hospital, index) => (
                <motion.div
                  key={hospital._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-xl border border-slate-100"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {hospital.image && (
                        <img 
                          src={hospital.image} 
                          alt={hospital.name} 
                          className="w-full h-48 object-cover rounded-2xl mb-4" 
                        />
                      )}
                      <h4 className="font-black text-slate-800 text-lg">{hospital.name}</h4>
                      {hospital.departments && hospital.departments.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {hospital.departments.map((dept: string, i: number) => (
                            <span key={i} className="px-3 py-1 bg-pink-50 text-pink-700 text-xs font-semibold rounded-full">
                              {dept}
                            </span>
                          ))}
                        </div>
                      )}
                      {hospital.address && (
                        <div className="flex items-center gap-2 mt-3 text-slate-600 text-sm font-semibold">
                          <MapPin className="w-4 h-4" />
                          {hospital.address}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-3 ml-4">
                      {hospital.phone && (
                        <a
                          href={`tel:${hospital.phone}`}
                          className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                        >
                          <Phone className="w-5 h-5" />
                          Call
                        </a>
                      )}
                      {hospital.googleMap && (
                        <a
                          href={hospital.googleMap}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                        >
                          <MapPin className="w-5 h-5" />
                          Map
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Hospitals;
