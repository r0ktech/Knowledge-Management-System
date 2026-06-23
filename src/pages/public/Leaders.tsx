import React from 'react';
import { Search, Grid, List, Filter, SlidersHorizontal } from 'lucide-react';
import LeaderCard from '../../components/common/LeaderCard';
import { leaders } from '../../data/mockData';
import { cn } from '../../utils/cn';

const Leaders = () => {
  const [view, setView] = React.useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedEra, setSelectedEra] = React.useState('All Eras');

  const eras = ['All Eras', 'Independence Era', 'Reform Era', 'Transition Era', 'Modern Era'];

  const filteredLeaders = leaders.filter(leader => {
    const matchesSearch = leader.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         leader.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEra = selectedEra === 'All Eras' || leader.era === selectedEra;
    return matchesSearch && matchesEra;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header section */}
      <div className="bg-primary pt-16 pb-32 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white font-serif mb-2">Leaders Directory</h1>
              <p className="text-slate-300">Explore the profiles of individuals who have led the Veridian State.</p>
            </div>
            <div className="flex bg-white/10 p-1 rounded-lg backdrop-blur-sm">
              <button 
                onClick={() => setView('grid')}
                className={cn(
                  "p-2 rounded-md transition-all",
                  view === 'grid' ? "bg-accent text-white" : "text-white/70 hover:text-white"
                )}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setView('list')}
                className={cn(
                  "p-2 rounded-md transition-all",
                  view === 'list' ? "bg-accent text-white" : "text-white/70 hover:text-white"
                )}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="mx-auto max-w-7xl px-6 -mt-10">
        <div className="bg-white p-6 rounded-2xl shadow-xl border flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-accent transition-all text-sm"
            />
          </div>
          <div className="w-full md:w-64">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <select 
                value={selectedEra}
                onChange={(e) => setSelectedEra(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-0 rounded-xl focus:ring-2 focus:ring-accent transition-all text-sm appearance-none cursor-pointer"
              >
                {eras.map(era => (
                  <option key={era} value={era}>{era}</option>
                ))}
              </select>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/95 transition-all w-full md:w-auto">
            <SlidersHorizontal className="h-4 w-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="mx-auto max-w-7xl px-6 mt-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Showing {filteredLeaders.length} Results
          </h2>
        </div>

        {filteredLeaders.length > 0 ? (
          <div className={cn(
            "grid gap-8",
            view === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
          )}>
            {filteredLeaders.map(leader => (
              <LeaderCard key={leader.id} leader={leader} view={view} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-300">
            <h3 className="text-xl font-bold text-slate-400">No leaders found matching your criteria</h3>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedEra('All Eras');}}
              className="mt-4 text-accent font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaders;
