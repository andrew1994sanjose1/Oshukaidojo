import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, Users, ShoppingBag, Calendar, 
  Trash2, Edit3, Plus, Search, Filter, 
  CheckCircle, MoreHorizontal 
} from 'lucide-react';
import { INITIAL_MEMBERS, PRODUCTS, ACHIEVEMENTS } from '../constants';

export default function OfficePortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'products' | 'events'>('members');
  const [members, setMembers] = useState(INITIAL_MEMBERS);

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-slate-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-slate-900 rounded-4xl shadow-2xl border border-slate-800 overflow-hidden"
        >
          <div className="bg-slate-950 p-10 text-white text-center border-b border-slate-800">
            <ShieldAlert size={64} className="mx-auto mb-4 text-blue-500" />
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">Command Center</h2>
            <p className="text-slate-500 font-light text-sm uppercase tracking-widest mt-2">Restricted Administrative Access</p>
          </div>
          <div className="p-10 space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Admin Authorization Token</label>
                <input type="password" placeholder="••••-••••-••••" className="w-full px-4 py-3 bg-slate-950 rounded-xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none placeholder:text-slate-800" />
              </div>
            </div>
            <button 
              onClick={() => setIsLoggedIn(true)}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              Initialize Handshake
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const deleteMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col gap-10">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-12 border-b border-slate-800">
        <div>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter">Network Node: ADMIN</h1>
          <p className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mt-2">Managing 142 Active Members • Dojo Security Verified</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-800 shadow-xl">
          {[
            { id: 'members', label: 'Members', icon: Users },
            { id: 'products', label: 'Inventory', icon: ShoppingBag },
            { id: 'events', label: 'Broadcasts', icon: Calendar },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-3 px-8 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-600 shadow-lg shadow-blue-500/20 text-white' 
                  : 'text-slate-500 hover:text-white hover:bg-slate-800'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'members' && (
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row gap-6 justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
              <input type="text" placeholder="Search decrypted records..." className="w-full pl-14 pr-6 py-4 bg-slate-900 rounded-2xl border border-slate-800 text-white focus:ring-1 focus:ring-blue-600 outline-none shadow-inner" />
            </div>
            <button className="flex items-center justify-center gap-3 px-10 py-4 bg-white text-slate-950 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-200 transition-all shadow-xl active:scale-95 leading-none">
              <Plus size={18} /> Register Member
            </button>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-slate-950/50 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-slate-800">
                  <tr>
                    <th className="px-10 py-6">Member Identity</th>
                    <th className="px-10 py-6">Rank Index</th>
                    <th className="px-10 py-6 text-center">Status</th>
                    <th className="px-10 py-6">Record Created</th>
                    <th className="px-10 py-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {members.map((member) => (
                    <tr key={member.id} className="hover:bg-blue-600/5 transition-all group">
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-slate-500 group-hover:text-blue-500 transition-colors border border-slate-700">{member.id.slice(-2)}</div>
                          <div>
                            <p className="font-black text-white uppercase italic group-hover:text-blue-400 transition-colors cursor-text" contentEditable>{member.name}</p>
                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <span className="font-black text-slate-400 uppercase tracking-widest text-[11px] cursor-text" contentEditable>{member.rank}</span>
                      </td>
                      <td className="px-10 py-6 text-center">
                        <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          member.status === 'Active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          <div className={`h-1.5 w-1.5 rounded-full ${member.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`} />
                          {member.status}
                        </span>
                      </td>
                      <td className="px-10 py-6 text-slate-500 font-bold text-xs uppercase tracking-widest">{member.joinedDate}</td>
                      <td className="px-10 py-6">
                        <div className="flex items-center justify-end gap-3">
                          <button className="p-3 text-slate-600 hover:text-blue-400 hover:bg-slate-800 rounded-xl transition-all border border-transparent hover:border-slate-700">
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={() => deleteMember(member.id)}
                            className="p-3 text-slate-600 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-8 bg-slate-950/50 border-t border-slate-800 text-center text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] flex items-center justify-center gap-4">
              <div className="h-1 w-12 bg-slate-800 rounded-full"></div>
              Live Record Editing Terminal • Synchronized Node
              <div className="h-1 w-12 bg-slate-800 rounded-full"></div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="aspect-[3/4] bg-slate-900 border-2 border-dashed border-slate-800 rounded-[2.5rem] flex flex-col justify-center items-center text-center cursor-pointer hover:bg-blue-600/5 hover:border-blue-500/30 transition-all group p-10">
            <div className="h-16 w-16 rounded-3xl bg-slate-950 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform border border-slate-800 shadow-xl group-hover:border-blue-500/40">
              <Plus size={32} />
            </div>
            <p className="font-black text-white uppercase tracking-widest italic text-lg leading-tight">Sync New<br/>Asset</p>
          </div>
          {PRODUCTS.map(product => (
            <div key={product.id} className="bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden group shadow-2xl flex flex-col transition-all hover:border-blue-500/30 hover:-translate-y-1">
              <div className="relative h-56 overflow-hidden">
                <img src={product.image} className="h-full w-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="h-10 w-10 bg-slate-950/80 backdrop-blur rounded-2xl flex items-center justify-center text-slate-400 hover:text-white border border-slate-800"><Edit3 size={16} /></button>
                  <button className="h-10 w-10 bg-slate-950/80 backdrop-blur rounded-2xl flex items-center justify-center text-slate-400 hover:text-red-500 border border-slate-800"><Trash2 size={16} /></button>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-2">{product.category}</p>
                <h4 className="font-black text-white mb-4 uppercase italic text-lg leading-tight cursor-text" contentEditable>{product.name}</h4>
                <div className="mt-auto">
                  <p className="text-2xl font-black text-white italic tracking-tighter" contentEditable>${product.price}</p>
                  <div className="mt-4 h-1 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-blue-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'events' && (
        <div className="space-y-8">
          {ACHIEVEMENTS.map(event => (
            <div key={event.id} className="group relative flex flex-col lg:flex-row gap-10 bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl transition-all hover:border-blue-500/30">
              <div className="w-full lg:w-80 h-64 overflow-hidden rounded-[2rem] border border-slate-800 relative">
                <img src={event.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              </div>
              <div className="flex-1 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <p className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px] italic" contentEditable>{event.date}</p>
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    <button className="flex items-center gap-2 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest border border-slate-700 rounded-xl hover:bg-slate-800 text-slate-400 group-hover:text-white transition-all"><Edit3 size={16} /> Edit Record</button>
                    <button className="flex items-center gap-2 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest bg-blue-600 text-white rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-500/20 transition-all"><CheckCircle size={16} /> Broadcast</button>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none" contentEditable>{event.title}</h3>
                <p className="text-slate-400 font-light leading-relaxed text-lg" contentEditable>{event.description}</p>
                <div className="flex gap-4">
                  <div className="bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Feed</div>
                  <div className="bg-slate-950 px-4 py-2 rounded-lg border border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Archive ID: #{event.id}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

}
