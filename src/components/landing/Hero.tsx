import { Search, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-primary py-24 sm:py-32">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent" />
        <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-accent" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold leading-6 text-accent ring-1 ring-inset ring-accent/20">
              Veridian State Digital Archives
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-serif">
            Preserving the Legacy of <span className="text-accent">Veridian State</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto">
            Explore the comprehensive digital repository documenting leadership trajectories, 
            historical milestones, and the developmental evolution of our great state.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <div className="relative w-full max-w-lg">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="block w-full rounded-full border-0 bg-white/10 py-4 pl-10 pr-4 text-white placeholder:text-slate-400 focus:bg-white focus:text-primary focus:ring-2 focus:ring-accent sm:text-sm transition-all"
                placeholder="Search leaders, events, or documents..."
              />
            </div>
            <button className="rounded-full bg-accent px-8 py-4 text-sm font-semibold text-white shadow-sm hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent flex items-center gap-2">
              Explore Timeline <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
