import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UserCircle, ShoppingBag, Calendar, QrCode, 
  ChevronRight, LogOut, CheckCircle, Package 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { WEEKLY_SCHEDULE, PRODUCTS } from '../constants';

export default function MemberDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'membership' | 'schedule' | 'shop' | 'attendance'>('membership');

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-slate-950">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-slate-900 rounded-4xl shadow-2xl border border-slate-800 overflow-hidden"
        >
          <div className="bg-blue-600 p-10 text-white text-center">
            <UserCircle size={64} className="mx-auto mb-4" />
            <h2 className="text-3xl font-black uppercase italic">Member Login</h2>
            <p className="text-blue-100 font-light text-sm opacity-80 uppercase tracking-widest mt-2">Access your dojo dashboard</p>
          </div>
          <div className="p-10 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Student ID</label>
              <input type="text" defaultValue="STUDENT-101" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Password</label>
              <input type="password" defaultValue="••••••••" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none" />
            </div>
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
            >
              Log In
            </button>
            <p className="text-[10px] text-center text-slate-500 uppercase font-bold">Demo Mode: Use any details to log in.</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar Nav */}
      <aside className="w-full md:w-64 space-y-3">
        <div className="p-8 bg-slate-900 rounded-4xl border border-slate-800 text-white mb-6">
          <div className="flex flex-col items-center text-center gap-4 mb-6">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-black text-2xl border-4 border-slate-800 shadow-xl">AJ</div>
            <div>
              <p className="font-black text-lg uppercase italic">Alex Johnson</p>
              <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-1">Green Belt</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest bg-slate-800 px-3 py-3 rounded-xl hover:bg-red-500/20 hover:text-red-400 border border-slate-700 transition-all"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {[
          { id: 'membership', label: 'Dashboard', icon: UserCircle },
          { id: 'schedule', label: 'Schedule', icon: Calendar },
          { id: 'shop', label: 'Shop', icon: ShoppingBag },
          { id: 'attendance', label: 'Attendance', icon: QrCode },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={cn(
              "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition-all border",
              activeTab === item.id 
                ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20' 
                : 'text-slate-500 border-transparent hover:bg-slate-900 hover:text-slate-300'
            )}
          >
            <item.icon size={20} />
            {item.label}
          </button>
        ))}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] border border-slate-800 p-10 min-h-[600px] shadow-2xl">
        {activeTab === 'membership' && (
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Member Overview</h2>
              <div className="flex items-center gap-2 text-[10px] bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-slate-300 font-bold uppercase tracking-widest">Active Status</span>
              </div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <UserCircle size={80} />
                </div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Member Tier</p>
                <div className="flex items-center gap-3 text-white font-black text-2xl uppercase italic">
                   Traditional Monthly
                </div>
                <p className="mt-4 text-xs text-blue-400 font-bold uppercase tracking-widest">Renews May 15, 2026</p>
              </div>
              <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <CheckCircle size={80} />
                </div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Current Standing</p>
                <div className="flex items-center gap-3 text-blue-500 font-black text-2xl uppercase italic">
                  6th Kyu Green
                </div>
                <p className="mt-4 text-xs text-slate-400 font-bold uppercase tracking-widest">Grading Eligibility: June</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60">
              <div className="bg-slate-900 p-5 font-black uppercase text-xs tracking-[0.2em] text-slate-500 border-b border-slate-800">Recent Dojo Activity</div>
              <div className="divide-y divide-slate-800/50">
                <div className="p-6 flex justify-between items-center group hover:bg-blue-600/5 transition-all">
                  <div>
                    <p className="font-bold text-white uppercase italic">Traditional Kata Session</p>
                    <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest mt-0.5">Advanced Class • Mat 1</p>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">Yesterday, 4:00 PM</span>
                </div>
                <div className="p-6 flex justify-between items-center group hover:bg-blue-600/5 transition-all">
                  <div>
                    <p className="font-bold text-white uppercase italic">Sparring Workshop</p>
                    <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest mt-0.5">Special Event</p>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">Oct 12, 2023</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-10">
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Your Training Regimen</h2>
            <div className="grid gap-6">
              {WEEKLY_SCHEDULE.map((item) => (
                <div key={item.id} className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-8 bg-slate-900/60 rounded-3xl border border-slate-800 hover:border-blue-500/30 transition-all shadow-sm">
                  <div className="flex items-center gap-10">
                    <div className="text-blue-500 font-black text-3xl italic tracking-tighter w-28">{item.time}</div>
                    <div className="h-10 w-[1px] bg-slate-800 hidden sm:block"></div>
                    <div>
                      <h4 className="text-xl font-bold text-white uppercase italic">{item.class}</h4>
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">SENSEI: {item.instructor}</p>
                    </div>
                  </div>
                  <div className="mt-6 sm:mt-0 px-6 py-2 bg-slate-950 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 border border-slate-800 group-hover:border-blue-500/20 group-hover:bg-blue-600/10 transition-all text-center">
                    {item.level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="space-y-10">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Dojo Pro Shop</h2>
              <button className="flex items-center gap-2 text-blue-400 font-black text-[10px] uppercase tracking-widest bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 hover:text-white transition-all">
                <Package size={16} /> My Gear
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.map((product) => (
                <div key={product.id} className="group flex flex-col bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-xl transition-all hover:-translate-y-1">
                  <div className="relative h-56 overflow-hidden">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-blue-600 rounded-lg text-[9px] font-black uppercase tracking-widest text-white shadow-lg">{product.category}</span>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h4 className="font-bold text-lg text-white mb-6 leading-tight uppercase italic">{product.name}</h4>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-2xl font-black text-white italic tracking-tighter">${product.price}</span>
                      <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                        Order <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="flex flex-col items-center justify-center py-12 space-y-10 max-w-md mx-auto text-center">
            <div className="relative p-16 bg-slate-950 rounded-4xl border-2 border-dashed border-slate-800 shadow-inner group">
              <QrCode size={200} className="text-slate-800 transition-colors group-hover:text-blue-900" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-5/6 w-5/6 border-2 border-blue-500/30 rounded-2xl animate-pulse" />
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-[scan_2s_linear_infinite]" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-black text-white uppercase italic tracking-tight">Digital Dojo Pass</h3>
              <p className="mt-4 text-slate-500 font-light leading-relaxed">Present this scanner interface to the instructor's terminal to verify your attendance for today's session.</p>
            </div>
            <div className="flex gap-4 w-full">
               <button className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-all">
                Open Camera
              </button>
              <button className="flex-1 py-4 bg-slate-800 text-slate-400 rounded-2xl font-black uppercase tracking-widest border border-slate-700 hover:bg-slate-700 hover:text-white transition-all">
                My Stats
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

}
