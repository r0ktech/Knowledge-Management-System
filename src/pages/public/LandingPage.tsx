import Hero from '../../components/landing/Hero';
import StatsSection from '../../components/landing/StatsSection';
import FeaturedLeaders from '../../components/landing/FeaturedLeaders';
import HistoricalHighlights from '../../components/landing/HistoricalHighlights';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <StatsSection />
      <FeaturedLeaders />
      <HistoricalHighlights />
      
      {/* Search & Resources Section */}
      <section className="bg-primary py-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-6 font-serif">Deepen Your Research</h2>
          <p className="text-slate-300 mb-10 text-lg">
            Access thousands of archived documents, legislative records, and historical media 
            through our public research portal.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-accent text-white px-8 py-3 rounded-full font-bold hover:bg-accent/90 transition-all">
              Digital Archive
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all">
              Research Guides
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default LandingPage;
