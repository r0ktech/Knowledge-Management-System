import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, User } from 'lucide-react';
import type { Leader } from '../../types';

interface LeaderCardProps {
  leader: Leader;
  view: 'grid' | 'list';
}

const LeaderCard = ({ leader, view }: LeaderCardProps) => {
  if (view === 'list') {
    return (
      <Link 
        to={`/leader/${leader.id}`}
        className="flex items-center gap-6 p-4 bg-white border rounded-xl hover:shadow-md hover:border-accent/30 transition-all group"
      >
        <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-slate-100 shrink-0">
          <img src={leader.photo} alt={leader.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">{leader.name}</h3>
            <span className="text-xs font-bold text-accent uppercase tracking-wider">{leader.tenure}</span>
          </div>
          <p className="text-sm font-medium text-slate-500">{leader.position}</p>
          <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {leader.era}</span>
            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {leader.party}</span>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-accent" />
      </Link>
    );
  }

  return (
    <Link 
      to={`/leader/${leader.id}`}
      className="group flex flex-col bg-white border rounded-2xl overflow-hidden hover:shadow-xl hover:border-accent/30 transition-all"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img 
          src={leader.photo} 
          alt={leader.name} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded">
            {leader.era}
          </span>
        </div>
      </div>
      <div className="p-6">
        <p className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-2">{leader.tenure}</p>
        <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors mb-1">
          {leader.name}
        </h3>
        <p className="text-sm font-medium text-slate-500 mb-4">{leader.position}</p>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-xs font-medium text-slate-400">{leader.party}</span>
          <span className="text-primary hover:text-accent transition-colors">
            <ChevronRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default LeaderCard;
