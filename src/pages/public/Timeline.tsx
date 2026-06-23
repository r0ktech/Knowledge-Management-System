import React from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, ChevronRight, Info, Landmark } from 'lucide-react';
import { events } from '../../data/mockData';
import { cn } from '../../utils/cn';

const Timeline = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const categories = ['All', 'Political', 'Economic', 'Social', 'Cultural'];

  const filteredEvents = events.filter(e => 
    selectedCategory === 'All' || e.category === selectedCategory
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 border-b py-16 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs">Chronicle of Progress</span>
          <h1 className="text-4xl md:text-6xl font-black text-primary font-serif mt-4 mb-6">Historical Timeline</h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A comprehensive journey through the decades of Veridian State. 
            Navigate through pivotal moments and administrations.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-bold transition-all whitespace-nowrap",
                  selectedCategory === cat 
                    ? "bg-primary text-white" 
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find event..."
                className="pl-10 pr-4 py-2 bg-slate-50 border rounded-full text-sm focus:ring-2 focus:ring-accent outline-none"
              />
            </div>
            <button className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-slate-200 transition-all">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative">
          {/* Central Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-ml-0.5 w-0.5 h-full bg-slate-200" />

          <div className="space-y-24">
            {filteredEvents.map((event, idx) => {
              const date = new Date(event.date);
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-start md:items-center",
                    isEven ? "md:flex-row-reverse" : ""
                  )}
                >
                  {/* Date Bubble */}
                  <div className="absolute left-0 md:left-1/2 md:-ml-12 w-24 h-10 flex items-center justify-center bg-white border-2 border-accent rounded-full z-10 shadow-sm">
                    <span className="text-xs font-black text-primary uppercase">
                      {date.getFullYear()}
                    </span>
                  </div>

                  {/* Content Card Area */}
                  <div className="flex-1 w-full md:w-auto" />
                  
                  <div className={cn(
                    "mt-16 md:mt-0 flex-1 w-full pl-12 md:pl-0",
                    isEven ? "md:pr-24" : "md:pl-24"
                  )}>
                    <div className="bg-white p-8 rounded-3xl border shadow-sm hover:shadow-xl hover:border-accent/30 transition-all group relative">
                      <div className="flex items-center gap-2 mb-4">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold uppercase text-white",
                          event.category === 'Political' ? "bg-blue-600" :
                          event.category === 'Economic' ? "bg-emerald-600" :
                          "bg-amber-600"
                        )}>
                          {event.category}
                        </span>
                        <span className="text-slate-400 text-xs font-medium">
                          {date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors mb-3">
                        {event.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed mb-6">
                        {event.description}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <Landmark className="h-4 w-4 text-accent" />
                          <span className="text-xs font-bold text-primary italic">Vance Administration</span>
                        </div>
                        <button className="flex items-center gap-1 text-xs font-black text-primary hover:text-accent group/btn">
                          RELATED RECORDS <ChevronRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Administrations Legend Section */}
        <div className="mt-40 bg-primary rounded-[3rem] p-12 text-white overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 opacity-5">
            <Landmark className="h-96 w-96" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold font-serif mb-8 flex items-center gap-4">
              <Info className="h-8 w-8 text-accent" />
              Administrative Eras
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Vance Era (1960-1975)', 'Sterling Era (1975-1990)', 'Modern Era (1990-Pres.)'].map(era => (
                <div key={era} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group">
                  <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Timeline Phase</span>
                  <p className="font-bold text-lg mb-4">{era}</p>
                  <p className="text-sm text-slate-300 leading-relaxed group-hover:text-white transition-colors">
                    Detailed analysis of legislative changes and infrastructural projects during this phase.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
