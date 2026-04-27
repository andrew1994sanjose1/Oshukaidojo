import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, MapPin, Clock, Send } from 'lucide-react';
import { WEEKLY_SCHEDULE } from '../constants';

export default function TrialsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left Side: Information & Schedule */}
        <div className="space-y-12">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-6 uppercase italic">Begin Your Training Today</h1>
            <p className="text-lg text-slate-400 leading-relaxed font-light">
              Experience two free classes with no obligation. Whether you're a absolute beginner or looking to get back into martial arts, our doors are open.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-3 text-white uppercase italic">
              <Calendar className="text-blue-500" /> Weekly Schedule
            </h3>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 border-b border-slate-800 uppercase tracking-widest text-[10px] font-black text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Time</th>
                    <th className="px-6 py-4">Class Type</th>
                    <th className="px-6 py-4">Instructor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-400">
                  {WEEKLY_SCHEDULE.map((item) => (
                    <tr key={item.id} className="hover:bg-blue-600/5 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-200">{item.time}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-white uppercase italic">{item.class}</div>
                        <div className="text-[10px] text-blue-400 uppercase tracking-widest font-black mt-0.5">{item.level}</div>
                      </td>
                      <td className="px-6 py-4 font-light text-xs">{item.instructor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <MapPin className="text-blue-500 shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Location</h4>
                <p className="text-sm text-slate-500 font-light leading-snug">123 Tradition Lane, Kyoto Building, Floor 4</p>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <Clock className="text-blue-500 shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Session Length</h4>
                <p className="text-sm text-slate-500 font-light leading-snug">Classes last 60-90 minutes depending on level.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="sticky top-24 overflow-hidden rounded-3xl bg-slate-900 shadow-2xl border border-slate-800"
          >
            <div className="bg-blue-600 p-8 text-white text-center">
              <h2 className="text-2xl font-black uppercase italic">Start Free Trial</h2>
              <p className="mt-2 text-blue-100 font-light text-sm opacity-80 uppercase tracking-widest">No credit card required. Just show up!</p>
            </div>

            <div className="p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="mx-auto h-20 w-20 bg-blue-500/10 text-blue-500 rounded-2xl border border-blue-500/20 flex items-center justify-center">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-white italic uppercase">Enrollment Received!</h3>
                  <p className="text-slate-400 font-light">Check your email for details. We look forward to seeing you in the dojo.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-blue-400 font-black text-xs uppercase tracking-widest hover:underline"
                  >
                    Submit another form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">First Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none placeholder:text-slate-700" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Last Name</label>
                      <input required type="text" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none placeholder:text-slate-700" placeholder="Doe" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                    <input required type="email" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none placeholder:text-slate-700" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Age Bracket</label>
                    <select required className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none appearance-none">
                      <option value="" className="bg-slate-950">Select Age Group</option>
                      <option value="child" className="bg-slate-950">Child (6-12)</option>
                      <option value="teen" className="bg-slate-950">Teen (13-17)</option>
                      <option value="adult" className="bg-slate-950">Adult (18+)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Current Experience</label>
                    <textarea className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none min-h-[100px] placeholder:text-slate-700" placeholder="Tell us if you have trained before..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-white text-slate-950 rounded-xl font-black uppercase tracking-widest hover:bg-slate-200 transition-all flex items-center justify-center gap-2 group">
                    Enroll Now <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
