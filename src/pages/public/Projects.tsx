import { Search, Calendar, CheckCircle2, Clock, Globe, ChevronRight } from 'lucide-react';
import { projects } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const Projects = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-primary pt-24 pb-48 relative overflow-hidden px-6">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-black text-white font-serif mb-6 leading-tight">
              State Development <span className="text-accent">Initiatives</span>
            </h1>
            <p className="text-lg text-slate-300">
              Tracking the physical and structural transformation of Veridian State. 
              Review major infrastructure, educational, and health projects by administration.
            </p>
          </div>
        </div>
        {/* Abstract background element */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 -mt-24 pb-20">
        {/* Filters and Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 bg-white p-8 rounded-[2rem] shadow-xl border flex flex-col md:flex-row gap-6 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search projects (e.g. Highways, Schools, Hospitals)..."
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-accent outline-none text-sm"
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              {['All', 'Completed', 'Ongoing'].map(status => (
                <button key={status} className={cn(
                  "px-6 py-3 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  status === 'All' ? "bg-primary text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                )}>
                  {status}
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-[2rem] shadow-xl border flex items-center justify-between">
             <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Status</p>
                <p className="text-2xl font-black text-primary">84.2%</p>
             </div>
             <div className="h-12 w-12 rounded-full border-4 border-slate-100 border-t-accent animate-spin-slow" />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border hover:shadow-2xl transition-all group lg:flex"
            >
              <div className="lg:w-2/5 relative overflow-hidden h-64 lg:h-auto">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6">
                  <span className={cn(
                    "px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 backdrop-blur-md shadow-lg",
                    project.status === 'Completed' ? "bg-emerald-500/90 text-white" : "bg-amber-500/90 text-white"
                  )}>
                    {project.status === 'Completed' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="lg:w-3/5 p-10 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black text-accent uppercase tracking-widest">{project.category}</span>
                  <span className="h-1 w-1 bg-slate-300 rounded-full" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{project.administration}</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4 font-serif group-hover:text-accent transition-colors leading-tight">
                  {project.name}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>
                <div className="grid grid-cols-2 gap-4 pb-8 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-[8px] font-bold text-slate-400 uppercase">Started</p>
                      <p className="text-xs font-bold text-primary">{project.startDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-[8px] font-bold text-slate-400 uppercase">Sector</p>
                      <p className="text-xs font-bold text-primary">Urban Development</p>
                    </div>
                  </div>
                </div>
                <button className="pt-6 flex items-center justify-between group/link">
                  <span className="text-sm font-bold text-primary group-hover/link:text-accent transition-all">Project Documentation</span>
                  <ChevronRight className="h-5 w-5 text-slate-300 group-hover/link:text-accent transform group-hover/link:translate-x-1 transition-all" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
