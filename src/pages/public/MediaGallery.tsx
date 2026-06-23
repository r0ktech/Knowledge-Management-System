import { Camera, Video, Mic, Search, Filter, Maximize2, Download } from 'lucide-react';
import { mediaItems } from '../../data/mockData';
import { motion } from 'framer-motion';

const MediaGallery = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-slate-50 py-16 px-6 border-b">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Visual History</span>
            <h1 className="text-4xl md:text-5xl font-black text-primary font-serif">State Media Gallery</h1>
            <p className="mt-4 text-slate-600">
              Photographic records, cinematic footage, and historic audio recordings 
              documenting the life of Veridian State.
            </p>
          </div>
          <div className="flex bg-white p-1 rounded-xl shadow-sm border">
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold">All Media</button>
            <button className="px-4 py-2 text-slate-500 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">Photos</button>
            <button className="px-4 py-2 text-slate-500 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all">Videos</button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by keyword, date, or event..."
              className="w-full pl-12 pr-6 py-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-accent outline-none text-sm shadow-inner"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-4 border rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Filter className="h-4 w-4" /> Filters
          </button>
        </div>

        {/* Masonry Grid (Simplified) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white rounded-[2rem] overflow-hidden border hover:shadow-2xl transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-3 bg-white text-primary rounded-full hover:bg-accent hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 duration-300">
                    <Maximize2 className="h-5 w-5" />
                  </button>
                  <button className="p-3 bg-white text-primary rounded-full hover:bg-accent hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                   <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase text-primary flex items-center gap-1.5 border">
                      {item.type === 'Photograph' ? <Camera className="h-3 w-3" /> : item.type === 'Video' ? <Video className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
                      {item.type}
                   </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-2">
                   <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">{item.title}</h3>
                   <span className="text-[10px] font-black text-slate-400">{new Date(item.date).getFullYear()}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium capitalize">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Fills Grid with generic items for visual balance */}
          {[1,2,3].map(i => (
             <div key={i} className="aspect-[4/3] rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center p-12 text-center border-dashed">
                <div>
                   <div className="h-12 w-12 rounded-full border-2 border-slate-200 border-t-accent animate-spin mx-auto mb-4" />
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">Loading more historical media...</p>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaGallery;
