import { Calendar, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  {
    year: '1960',
    title: 'Establishment of Statehood',
    description: 'The formal reorganization and recognition of Veridian as a sovereign state entity.',
  },
  {
    year: '1982',
    title: 'The Industrial Revolution',
    description: 'Major economic shift marked by the opening of the Veridian Energy Hub.',
  },
  {
    year: '2005',
    title: 'Digital Veridian Initiative',
    description: 'The foundation of modern governance through full digital infrastructure integration.',
  },
];

const HistoricalHighlights = () => {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-serif">Historical Highlights</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            A journey through the pivotal moments that defined the character and progress of our state.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line for timeline */}
          <div className="absolute left-1/2 -ml-0.5 h-full w-0.5 bg-slate-200 hidden md:block" />

          <div className="space-y-12">
            {highlights.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1 w-full" />
                
                <div className="absolute left-1/2 -ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary border-4 border-white shadow-sm z-10 hidden md:flex">
                  <Calendar className="h-3 w-3 text-white" />
                </div>
                
                <div className="flex-1 w-full bg-slate-50 p-8 rounded-3xl border shadow-sm hover:shadow-md hover:border-accent/30 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-accent">{item.year}</span>
                    <div className="h-0.5 flex-1 mx-4 bg-slate-200" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all">
              Explore Full Timeline <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoricalHighlights;
