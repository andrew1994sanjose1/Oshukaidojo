/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, X, Home as HomeIcon, Award, Users, 
  Calendar, ShoppingBag, ShieldCheck, 
  UserCircle, Settings, QrCode, ClipboardList 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { UserRole } from './types';
import LandingPage from './pages/LandingPage';
import TrialsPage from './pages/TrialsPage';
import MemberDashboard from './pages/MemberDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import OfficePortal from './pages/OfficePortal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('public');

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon, roles: ['public'] },
    { id: 'trials', label: 'Start Free Trial', icon: Award, roles: ['public'] },
    { id: 'member', label: 'Member Portal', icon: UserCircle, roles: ['public', 'member'] },
    { id: 'instructor', label: 'Instructors', icon: ShieldCheck, roles: ['public', 'instructor'] },
    { id: 'office', label: 'Office Portal', icon: Settings, roles: ['public', 'admin'] },
  ];

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <LandingPage onNavigate={handleNav} />;
      case 'trials': return <TrialsPage />;
      case 'member': return <MemberDashboard />;
      case 'instructor': return <InstructorDashboard />;
      case 'office': return <OfficePortal />;
      default: return <LandingPage onNavigate={handleNav} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md shadow-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div 
            className="flex cursor-pointer items-center gap-2" 
            onClick={() => handleNav('home')}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <ShieldCheck size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              OSHUKAI<span className="text-blue-500">DOJO</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                  currentPage === item.id 
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/20" 
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-x-0 top-16 z-40 border-b border-slate-800 bg-slate-900 p-4 shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-all border",
                      currentPage === item.id 
                        ? "bg-blue-600 text-white border-blue-500" 
                        : "text-slate-400 hover:bg-slate-800 border-transparent"
                    )}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Area */}
      <main className="mx-auto min-h-[calc(100vh-4rem)]">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 bg-slate-900/30 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center gap-2">
            <ShieldCheck className="text-blue-500" />
            <span className="text-lg font-bold text-white uppercase tracking-widest">OSHUKAI DOJO</span>
          </div>
          <p className="mb-8 max-w-md mx-auto text-slate-400 leading-relaxed font-light">
            Dedicated to the traditional teachings of Okinawan Karate. Building character, strength, and discipline since 1994.
          </p>
          <div className="flex justify-center gap-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
          <p className="mt-12 text-[10px] text-slate-600 uppercase tracking-widest font-black">
            © 2026 Oshukai Traditional Karate School. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
