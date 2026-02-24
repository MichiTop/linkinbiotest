/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Verified, Zap, Lock, Handshake, Twitter, Linkedin, Github } from 'lucide-react';
import ServiceCard from './components/ServiceCard';
import BookingDrawer from './components/BookingDrawer';
import { Service } from './types';

const SERVICES: Service[] = [
  {
    id: 'audit',
    title: '1:1 Technical Audit',
    duration: '45 min',
    price: '$150',
    icon: 'troubleshoot',
    imageUrl: 'https://picsum.photos/seed/tech-audit/400/400',
  },
  {
    id: 'setup',
    title: 'System Setup',
    duration: '90 min',
    price: '$300',
    icon: 'settings_suggest',
    imageUrl: 'https://picsum.photos/seed/system-setup/400/400',
  },
  {
    id: 'fix',
    title: 'Quick Fix',
    duration: '20 min',
    price: '$50',
    icon: 'bug_report',
    imageUrl: 'https://picsum.photos/seed/quick-fix/400/400',
  },
  {
    id: 'mentorship',
    title: 'Mentorship',
    duration: '60 min',
    price: '$120',
    icon: 'school',
    imageUrl: 'https://picsum.photos/seed/mentorship/400/400',
  },
];

const TAGS = [
  { icon: <Verified size={16} />, label: 'Verified' },
  { icon: <Zap size={16} />, label: 'Fast Response' },
  { icon: <Lock size={16} />, label: 'Secure' },
  { icon: <Handshake size={16} />, label: 'Trusted' },
];

export default function App() {
  const [selectedService, setSelectedService] = React.useState<Service | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  
  const { scrollY } = useScroll();
  
  // Header transforms
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0]);
  const stickyHeaderOpacity = useTransform(scrollY, [100, 200], [0, 1]);
  const stickyHeaderY = useTransform(scrollY, [100, 200], [-20, 0]);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsDrawerOpen(true);
  };

  return (
    <div className="relative flex flex-col w-full max-w-md mx-auto min-h-screen overflow-x-hidden bg-background-dark pb-8">
      {/* Sticky Compact Header */}
      <motion.div 
        style={{ opacity: stickyHeaderOpacity, y: stickyHeaderY }}
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 bg-background-dark/80 backdrop-blur-md border-b border-white/5 max-w-md mx-auto"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden">
            <img 
              alt="Profile Avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDttU6j7NoV87wetVga_dZM5c6ZY-pSt1r5uNmfsytQAy6uhp5bNJMfMkQ8v29eyefjqSJU2-tSCHteJ7Ch02N3An4-Zo19kK0eSkc9BiMyS2Gx1PwCzmVRPohOatNQ6ij9fWZLgG5Q1oZGfUKyU-lT6Bc2cSEaa06j5Z_a3RvBxrCz6kK9kvrMSNUGTzWBTcYP6f2Z7tnQu8hbnXEd7YSdeBprKqex5xVNcnp4DmBedrvIvFqwnlP0KQRSUvvPmpw_QXFTuhEkp6WN"
            />
          </div>
          <span className="font-bold text-lg">nyra.hub</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Online</span>
        </div>
      </motion.div>

      {/* Main Hero Header (Fades out) */}
      <motion.div style={{ opacity: headerOpacity }}>
        {/* Header Image */}
        <div className="relative w-full h-48 sm:h-56">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDyfyWpTyD0vN9Dn_NBjXzb9JGt5EEq7zr-GAROpxeKGAvYsAEObkCs3xqRSjFQ00kitdmttVl9tFng56jojD35p4YwL_4HlMdKgNBO4KTM9VAGLKjU5pz6YwHChrrGz3z3jrOtlGMRY-EACdZsWRDwTDzcWhVSdktD2_0EssNmR2mlakpWTNQK079sWx-urg0AVbbeAsQJzRqdgvFTqGCEdB3nn_jr1jWA4VF0xIAOMIVV0ajiU7HGUiYkq6HMVRDJabiY6P8NqFpH")' }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Profile Info */}
        <div className="relative px-4 -mt-12 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-full border-[3px] border-background-dark bg-gray-800 overflow-hidden shadow-xl">
              <img 
                alt="Profile Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDttU6j7NoV87wetVga_dZM5c6ZY-pSt1r5uNmfsytQAy6uhp5bNJMfMkQ8v29eyefjqSJU2-tSCHteJ7Ch02N3An4-Zo19kK0eSkc9BiMyS2Gx1PwCzmVRPohOatNQ6ij9fWZLgG5Q1oZGfUKyU-lT6Bc2cSEaa06j5Z_a3RvBxrCz6kK9kvrMSNUGTzWBTcYP6f2Z7tnQu8hbnXEd7YSdeBprKqex5xVNcnp4DmBedrvIvFqwnlP0KQRSUvvPmpw_QXFTuhEkp6WN"
              />
            </div>
          </motion.div>
          
          <h1 className="mt-4 text-[32px] font-bold tracking-tight text-center leading-tight">nyra.hub</h1>
          <p className="mt-2 text-sm text-center text-gray-400 font-normal max-w-[280px]">
            Technical Scheduling & Automation Experts helping you reclaim your time.
          </p>

          {/* Status Badge */}
          <div className="mt-4 flex items-center gap-2 px-4 py-1.5 bg-card-dark/50 rounded-full border border-white/5">
            <div className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-20 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary shadow-[0_0_8px_rgba(211,255,51,0.6)]"></span>
            </div>
            <span className="text-xs font-medium text-white/90">Available today</span>
          </div>
        </div>
      </motion.div>

      {/* Horizontal Tags */}
      <div className="w-full mt-6 pl-4">
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 pr-4">
          {TAGS.map((tag, i) => (
            <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card-dark border border-white/5 shrink-0">
              <span className="text-gray-400">{tag.icon}</span>
              <span className="text-xs font-medium text-gray-300">{tag.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links (Moved up) */}
      <div className="mt-6 px-4 flex justify-center gap-4">
        <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full bg-card-dark border border-white/5 text-gray-400 hover:text-white hover:border-primary/30 transition-all hover:scale-110">
          <Twitter size={20} />
        </a>
        <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full bg-card-dark border border-white/5 text-gray-400 hover:text-white hover:border-primary/30 transition-all hover:scale-110">
          <Linkedin size={20} />
        </a>
        <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full bg-card-dark border border-white/5 text-gray-400 hover:text-white hover:border-primary/30 transition-all hover:scale-110">
          <Github size={20} />
        </a>
      </div>

      {/* Services List */}
      <div className="flex flex-col gap-3 p-4 mt-4">
        {SERVICES.map((service) => (
          <ServiceCard 
            key={service.id} 
            service={service} 
            onClick={handleServiceClick} 
          />
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-8 flex flex-col items-center justify-center">
        <div className="pb-6">
          <p className="text-xs text-gray-500 tracking-wide">Powered by nyra</p>
        </div>
      </div>

      {/* Booking Drawer */}
      <BookingDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        service={selectedService}
      />
    </div>
  );
}
