import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, Calendar, Users, QrCode, 
  LogOut, Plus, Edit, Trash2, CheckCircle 
} from 'lucide-react';
import { WEEKLY_SCHEDULE } from '../constants';

export default function InstructorDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showQR, setShowQR] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-slate-950">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-slate-900 rounded-4xl shadow-2xl border border-slate-800 overflow-hidden"
        >
          <div className="bg-slate-950 p-10 text-white text-center border-b border-slate-800">
            <ShieldCheck size={64} className="mx-auto mb-4 text-blue-500" />
            <h2 className="text-3xl font-black uppercase italic">Instructor Portal</h2>
            <p className="text-slate-500 font-light text-sm uppercase tracking-widest mt-2">Class management & access</p>
          </div>
          <div className="p-10 space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Authorized Staff ID</label>
                <input type="text" defaultValue="SENSEI-404" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none" />
              </div>
            </div>
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20"
            >
              Verify Credentials
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8 pb-10 border-b border-slate-800">
        <div className="flex items-center gap-8">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1552072805-2a9039d00e57?auto=format&fit=crop&q=80&w=200" alt="Sato" className="h-24 w-24 rounded-full object-cover ring-4 ring-slate-800 shadow-2xl grayscale group-hover:grayscale-0 transition-all" />
            <div className="absolute -bottom-1 -right-1 bg-green-500 h-6 w-6 rounded-full border-4 border-slate-950 animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight uppercase italic">Sensei Sato</h1>
            <p className="text-blue-500 font-black text-xs uppercase tracking-widest mt-1">Senior Instructor • Head of Kumite</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => setShowQR(true)}
            className="flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
          >
            <QrCode size={18} /> Attendance Code
          </button>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-3 bg-slate-900 text-slate-400 px-6 py-4 rounded-2xl font-black uppercase text-xs tracking-widest border border-slate-800 hover:text-white hover:bg-slate-800 transition-all"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Statistics */}
        <div className="lg:col-span-1 space-y-8">
          <div className="p-10 bg-slate-900 rounded-4xl border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="absolute -right-8 -top-8 text-blue-500/5 rotate-12">
               <Calendar size={160} />
            </div>
            <h3 className="font-black text-slate-500 text-xs uppercase tracking-[0.3em] mb-10">Daily Workload</h3>
            <div className="space-y-8 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Active Sessions</span>
                <span className="text-4xl font-black text-white italic">04</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Expected Attendance</span>
                <span className="text-4xl font-black text-white italic">42</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500 tracking-widest">
                  <span>Capacity Utilization</span>
                  <span>75%</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div className="h-full w-3/4 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-500/10 border border-blue-400/20">
            <h3 className="font-black text-blue-100 text-[10px] uppercase tracking-widest mb-4">Urgent Task</h3>
            <p className="text-xl font-black italic uppercase leading-none">Senior Grading Seminar</p>
            <p className="mt-2 text-sm text-blue-100 font-light">Prepare scorecards for Brown Belt candidates. Session begins in 3 days.</p>
            <button className="mt-8 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/20">
              Initialize Protocols
            </button>
          </div>
        </div>

        {/* Real-time Schedule */}
        <div className="lg:col-span-2 bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden">
          <div className="p-10 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
              <Calendar className="text-blue-500" /> Teaching Roster
            </h3>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 bg-slate-950 px-4 py-2 rounded-full border border-slate-800">MONDAY, OCT 27, 2026</div>
          </div>
          <div className="divide-y divide-slate-800/50">
            {WEEKLY_SCHEDULE.filter(s => s.instructor === 'Sensei Sato').map((item) => (
              <div key={item.id} className="p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8 hover:bg-blue-600/5 transition-all group">
                <div className="flex items-center gap-10">
                  <div className="w-32">
                    <p className="text-3xl font-black text-white italic tracking-tighter">{item.time}</p>
                    <p className="text-[10px] text-blue-500 uppercase font-black tracking-widest mt-1">SESSION START</p>
                  </div>
                  <div className="h-10 w-[1px] bg-slate-800 hidden lg:block"></div>
                  <div>
                    <h4 className="text-2xl font-bold text-white uppercase italic leading-none">{item.class}</h4>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-2">{item.level} Program</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-slate-500 hover:text-blue-500 hover:border-blue-500/40 transition-all active:scale-95">
                    <Edit size={20} />
                  </button>
                  <button className="flex items-center gap-3 px-8 py-4 bg-white text-slate-950 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-200 transition-all shadow-xl active:scale-95 leading-none">
                    Start Roll Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* QR Code Modal Overlay */}
      {showQR && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-slate-900 rounded-[3rem] p-12 text-center shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-slate-800"
          >
            <div className="mb-10 p-10 bg-white rounded-4xl inline-block shadow-2xl relative group">
              <QrCode size={200} className="text-slate-950" />
              <div className="absolute inset-0 border-4 border-blue-500/20 rounded-4xl animate-pulse"></div>
            </div>
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tight">Active Scan Protocol</h2>
            <p className="mt-4 text-slate-500 font-light mb-10 leading-snug">Present this code to the class:<br/><span className="font-black text-blue-500 uppercase tracking-widest text-sm mt-2 block">Advanced Traditional • 18:00 PM</span></p>
            <button 
              onClick={() => setShowQR(false)}
              className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              Terminate Session
            </button>
            <p className="mt-6 text-[10px] text-slate-600 uppercase font-black tracking-widest italic animate-pulse">Encryption sequence rotates in 14:59</p>
          </motion.div>
        </div>
      )}
    </div>
  );

}
