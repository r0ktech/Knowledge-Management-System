import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { leaders } from '../../data/mockData';

const FeaturedLeaders = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl font-serif">Featured Leaders</h2>
            <p className="mt-4 text-lg text-slate-600">
              Profiles of individuals who have shaped the trajectory of Veridian State through their service and vision.
            </p>
          </div>
          <Link to="/leaders" className="text-accent font-semibold flex items-center hover:underline">
            View full directory <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leaders.slice(0, 3).map((leader, index) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md border hover:shadow-xl transition-all"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={leader.photo} 
                  alt={leader.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">{leader.tenure}</p>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">{leader.name}</h3>
                <p className="mt-1 text-sm font-medium text-slate-500">{leader.position}</p>
                <p className="mt-4 text-sm text-slate-600 line-clamp-3 italic">
                  "{leader.bio}"
                </p>
                <Link 
                  to={`/leader/${leader.id}`}
                  className="mt-6 flex items-center text-sm font-bold text-primary hover:text-accent"
                >
                  Read Biography <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLeaders;
