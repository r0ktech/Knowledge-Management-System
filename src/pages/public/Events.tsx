import { Search, Calendar, Landmark, Tag, ChevronRight, Info } from 'lucide-react';
import { events } from '../../data/mockData';
import { motion } from 'framer-motion';

const Events = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Background with texture */}
      <div className="bg-primary pt-16 pb-32 relative overflow-hidden px-6">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="h-full w-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="mx-auto max-w-7xl relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black text-white font-serif mb-4">Historical Events</h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            A curated collection of events that shaped the cultural, economic, and political landscape of the Veridian State.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 -mt-10">
        {/* Search & Stats Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border flex flex-col md:flex-row gap-6 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search historical events, laws, or milestones..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-accent transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-8 pl-4 border-l border-slate-100 hidden md:flex">
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</p>
                <p className="text-xl font-bold text-primary">124</p>
             </div>
             <div className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">This Era</p>
                <p className="text-xl font-bold text-accent">12</p>
             </div>
          </div>
          <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm w-full md:w-auto hover:bg-primary/95 transition-all">
            Advanced Search
          </button>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap items-center gap-3 mt-12 mb-8">
          {['All Events', 'Inaugurations', 'Legislative Acts', 'Diplomacy', 'State Conflicts', 'Infrastructure'].map((cat, idx) => (
            <button 
              key={cat}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                idx === 0 ? "bg-accent border-accent text-white" : "bg-white border-slate-200 text-slate-600 hover:border-accent/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {events.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border rounded-3xl overflow-hidden hover:shadow-2xl transition-all group flex flex-col"
            >
              <div className="bg-primary/5 p-4 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" />
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">{event.date}</span>
                </div>
                <Tag className="h-3 w-3 text-slate-300" />
              </div>
              <div className="p-8 flex-1">
                <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-500 uppercase mb-4">
                  {event.category}
                </span>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors mb-4 font-serif leading-tight">
                  {event.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {event.description}
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-slate-50">
                  <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                    <Landmark className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Related Admin</p>
                    <p className="text-xs font-bold text-primary">Alistair Vance Admin</p>
                  </div>
                </div>
              </div>
              <button className="w-full bg-slate-50 py-4 text-xs font-black text-primary uppercase tracking-widest group-hover:bg-accent group-hover:text-white transition-all flex items-center justify-center gap-2">
                View Full Records <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}

          {/* Add more events dynamically for visual completeness */}
          {[1,2,3].map(i => (
             <div key={i} className="bg-white/50 border border-dashed border-slate-300 rounded-3xl p-8 flex flex-col items-center justify-center text-center opacity-60 grayscale">
                <Info className="h-8 w-8 text-slate-300 mb-4" />
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">More Archive Data Coming</p>
                <p className="text-xs text-slate-400 mt-2">Connecting to historical database...</p>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
