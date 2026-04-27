import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, History, Users, Trophy, PlayCircle } from 'lucide-react';
import { INSTRUCTORS, ACHIEVEMENTS } from '../constants';

export default function LandingPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000" 
            alt="Karate Dojo" 
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-200 backdrop-blur-sm">
              TRADITION • DISCIPLINE • STRENGTH
            </span>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl">
              MASTER THE ART OF <span className="text-blue-500">KARATE</span>
            </h1>
            <p className="mt-8 text-lg font-light text-slate-300 sm:text-xl max-w-2xl mx-auto">
              Join Oshukai Dojo, where centuries of Okinawan tradition meet modern athletic excellence. Begin your journey toward self-mastery today.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <button 
                onClick={() => onNavigate('trials')}
                className="group flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
              >
                Join Free Trial
                <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
              </button>
              <button 
                onClick={() => onNavigate('member')}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-bold text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                Member Portal
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-900/40 text-blue-400 border border-blue-500/20 mb-6">
                <History size={24} />
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-white uppercase italic">Legacy of the School</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-400 font-light">
                <p>
                  Founded in 1994 by Hanshi Sato, Oshukai Dojo has been a pillar of the martial arts community for over three decades. Our lineage traces back directly to the masters of Naha-te, preserving the original spirit of Okinawan karate.
                </p>
                <p className="italic">
                  "We believe that karate is not merely about physical combat, but a way of life that fosters mental fortitude and compassion."
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                  <div className="text-3xl font-black text-blue-500">45+</div>
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Black Belts</div>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                  <div className="text-3xl font-black text-blue-500">12</div>
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Championships</div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
            >
              <img 
                src="https://images.unsplash.com/photo-1549474843-ed830045ce80?auto=format&fit=crop&q=80&w=1000" 
                alt="Sensei teaching" 
                className="h-full w-full object-cover grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl uppercase">Meet Our Instructors</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto font-light">
              Our world-class senseis bring decades of competitive and traditional expertise to help you achieve your goals.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {INSTRUCTORS.map((instructor, idx) => (
              <motion.div
                key={instructor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-3xl bg-slate-900 p-6 border border-slate-800 transition-all hover:bg-slate-800/50 hover:border-blue-500/30"
              >
                <div className="aspect-square w-full mb-6 overflow-hidden rounded-2xl border border-slate-800">
                  <img src={instructor.image} alt={instructor.name} className="h-full w-full object-cover transition-transform group-hover:scale-110 grayscale" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase">{instructor.name}</h3>
                <p className="text-blue-500 font-black text-xs uppercase tracking-tighter mb-3">{instructor.rank}</p>
                <p className="text-sm text-slate-400 leading-relaxed font-light">{instructor.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Gallery */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl uppercase">Gallery & Achievements</h2>
              <p className="mt-4 text-lg text-slate-400 font-light">Capturing the triumphs and training spirit of our dojo family.</p>
            </div>
            <button className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase tracking-widest hover:text-blue-400">
              View All Events <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="relative group overflow-hidden rounded-4xl bg-slate-900 border border-slate-800">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-80 w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pt-32 p-10 flex flex-col justify-end">
                  <span className="text-blue-500 font-black text-xs uppercase tracking-[0.2em]">{item.date}</span>
                  <h3 className="text-2xl font-black mt-2 uppercase italic">{item.title}</h3>
                  <p className="mt-2 text-slate-400 font-light line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
