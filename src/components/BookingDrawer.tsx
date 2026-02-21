import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, User, Phone, Check } from 'lucide-react';
import { Service } from '../types';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

const dates = [
  { day: 'Mon', date: '12', available: false },
  { day: 'Tue', date: '13', available: true },
  { day: 'Wed', date: '14', available: true },
  { day: 'Thu', date: '15', available: true },
  { day: 'Fri', date: '16', available: true },
];

const times = [
  '09:00 AM', '10:30 AM', '11:00 AM',
  '01:30 PM', '03:00 PM', '04:30 PM'
];

export default function BookingDrawer({ isOpen, onClose, service }: BookingDrawerProps) {
  const [selectedDate, setSelectedDate] = React.useState('13');
  const [selectedTime, setSelectedTime] = React.useState('10:30 AM');
  const [isBooked, setIsBooked] = React.useState(false);

  const handleConfirm = () => {
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 z-50 flex flex-col h-[85vh] bg-card-dark rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border-t border-white/10"
          >
            {/* Drag Handle */}
            <div className="w-full flex justify-center pt-4 pb-2 flex-shrink-0">
              <div className="w-12 h-1.5 bg-white/20 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-6 pb-4 flex justify-between items-center flex-shrink-0">
              <div>
                <h2 className="text-white text-2xl font-bold tracking-tight">Schedule Session</h2>
                <p className="text-primary/80 text-sm font-medium mt-1">
                  {service?.title} • {service?.price}
                </p>
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 pb-24 no-scrollbar">
              {isBooked ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-black">
                    <Check size={40} strokeWidth={3} />
                  </div>
                  <h3 className="text-2xl font-bold">Booking Confirmed!</h3>
                  <p className="text-gray-400">We'll contact you on WhatsApp shortly.</p>
                </div>
              ) : (
                <>
                  {/* Calendar */}
                  <div className="mb-8 mt-4">
                    <div className="flex justify-between items-end mb-4">
                      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Select Date</h3>
                      <div className="flex items-center gap-2">
                        <button className="text-white hover:text-primary transition-colors">
                          <ChevronLeft size={20} />
                        </button>
                        <span className="text-white text-sm font-medium">October 2023</span>
                        <button className="text-white hover:text-primary transition-colors">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
                      {dates.map((d) => (
                        <button
                          key={d.date}
                          disabled={!d.available}
                          onClick={() => setSelectedDate(d.date)}
                          className={`flex flex-col items-center justify-center min-w-[3.5rem] h-[4.5rem] rounded-2xl border transition-all ${
                            selectedDate === d.date
                              ? 'bg-primary border-primary shadow-[0_0_15px_rgba(211,255,51,0.3)] scale-105'
                              : d.available
                              ? 'border-white/10 bg-surface-highlight hover:border-primary/50'
                              : 'border-white/5 bg-white/5 opacity-40 cursor-not-allowed'
                          }`}
                        >
                          <span className={`text-xs mb-1 ${selectedDate === d.date ? 'text-black/60 font-medium' : 'text-gray-400'}`}>
                            {d.day}
                          </span>
                          <span className={`text-lg font-bold ${selectedDate === d.date ? 'text-black' : 'text-white'}`}>
                            {d.date}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="mb-8">
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4">Available Time</h3>
                    <div className="grid grid-cols-3 gap-3">
                      {times.map((t) => (
                        <button
                          key={t}
                          onClick={() => setSelectedTime(t)}
                          className={`py-2.5 px-2 rounded-full border text-sm transition-all ${
                            selectedTime === t
                              ? 'border-primary bg-primary/10 text-primary font-medium shadow-[0_0_10px_rgba(211,255,51,0.1)]'
                              : 'border-white/10 text-gray-300 hover:border-primary/50 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Form */}
                  <div className="flex flex-col gap-6">
                    <div className="space-y-2">
                      <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block ml-1">Full Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                          <User size={18} />
                        </div>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          className="w-full bg-surface-highlight text-white placeholder-gray-600 border border-transparent focus:border-primary focus:ring-0 rounded-2xl py-4 pl-11 pr-4 text-base transition-all outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block ml-1">WhatsApp Number</label>
                      <div className="flex gap-3">
                        <div className="relative w-28 flex-shrink-0">
                          <select className="w-full h-full appearance-none bg-surface-highlight text-white border border-transparent focus:border-primary focus:ring-0 rounded-2xl py-4 pl-4 pr-8 text-base outline-none cursor-pointer">
                            <option>US +1</option>
                            <option>PT +351</option>
                            <option>BR +55</option>
                            <option>UK +44</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none text-gray-500">
                            <ChevronRight size={16} className="rotate-90" />
                          </div>
                        </div>
                        <div className="relative flex-1">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                            <Phone size={18} />
                          </div>
                          <input
                            type="tel"
                            placeholder="(555) 000-0000"
                            className="w-full bg-surface-highlight text-white placeholder-gray-600 border border-transparent focus:border-primary focus:ring-0 rounded-2xl py-4 pl-11 pr-4 text-base transition-all outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Action */}
            {!isBooked && (
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-card-dark via-card-dark to-transparent pt-10">
                <button 
                  onClick={handleConfirm}
                  className="w-full bg-primary hover:bg-[#c2eb2b] active:scale-[0.98] transition-all text-black font-bold text-lg py-4 rounded-full shadow-[0_0_20px_rgba(211,255,51,0.2)] flex items-center justify-center gap-2 group"
                >
                  <span>Confirm Booking</span>
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
