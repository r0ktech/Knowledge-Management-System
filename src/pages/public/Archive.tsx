import { Search, FileText, Download, Filter, Eye, ChevronRight, Bookmark } from 'lucide-react';
import { documents } from '../../data/mockData';
import { motion } from 'framer-motion';

const Archive = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Search Header */}
      <div className="bg-primary py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="grid grid-cols-12 h-full gap-2">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-r border-dotted border-white h-full" />
            ))}
          </div>
        </div>
        
        <div className="mx-auto max-w-4xl relative z-10">
          <span className="text-accent font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Central Depository</span>
          <h1 className="text-4xl md:text-6xl font-black text-white font-serif mb-8">Digital Archive</h1>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search reports, gazettes, speeches..."
              className="w-full pl-14 pr-6 py-5 bg-white border-0 rounded-2xl shadow-2xl focus:ring-4 focus:ring-accent/20 outline-none transition-all text-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary/95 transition-all">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar / Filters */}
          <aside className="lg:w-64 space-y-8">
            <div>
              <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-4">Categories</h3>
              <div className="space-y-1">
                {['All Documents', 'Government Gazettes', 'Speeches & Addresses', 'Annual Reports', 'Legislative Acts', 'State Budgets'].map((cat, idx) => (
                  <button 
                    key={cat}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      idx === 0 ? "bg-slate-100 text-primary border border-slate-200" : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    {cat}
                    <ChevronRight className="h-4 w-4 opacity-30" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-dotted border-slate-300">
               <Bookmark className="h-5 w-5 text-accent mb-3" />
               <h4 className="text-sm font-bold text-primary mb-2">Research Access</h4>
               <p className="text-xs text-slate-500 leading-relaxed">
                 Need high-resolution copies for academic research? Apply for a digital research permit.
               </p>
               <button className="mt-4 text-xs font-black text-primary hover:text-accent flex items-center gap-1 group">
                 LEARN MORE <ChevronRight className="h-3 w-3 transform group-hover:translate-x-0.5 transition-transform" />
               </button>
            </div>
          </aside>

          {/* Main Content: Results */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8 border-b pb-6">
               <h2 className="text-xl font-bold text-primary font-serif">Recent Publications</h2>
               <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-slate-400" />
                  <select className="bg-transparent text-sm font-bold text-slate-500 border-0 outline-none cursor-pointer">
                    <option>Latest First</option>
                    <option>Oldest First</option>
                    <option>By Title A-Z</option>
                  </select>
               </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {documents.map((doc, idx) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 bg-white border rounded-2xl hover:shadow-lg hover:border-accent/30 transition-all group"
                >
                  <div className="h-16 w-16 rounded-xl bg-slate-50 border flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <FileText className="h-8 w-8 text-primary group-hover:text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                       <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{doc.category}</span>
                       <span className="h-1 w-1 rounded-full bg-slate-300" />
                       <span className="text-[10px] font-bold text-slate-400">{doc.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Format: {doc.type} • Size: {doc.size}</p>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all">
                      <Eye className="h-4 w-4" /> Preview
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/95 transition-all">
                      <Download className="h-4 w-4" /> Download
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 text-center">
               <button className="px-8 py-3 border-2 border-primary rounded-full text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all">
                  Load More Archive Files
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Archive;
