import { LayoutDashboard, Users, FileText, Calendar, ArrowUpRight, Clock, Star, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const quickLinks = [
  { name: 'Research Leaders', icon: Users, color: 'bg-blue-500', href: '/leaders' },
  { name: 'Browse Archive', icon: FileText, color: 'bg-emerald-500', href: '/archive' },
  { name: 'View Timeline', icon: Calendar, color: 'bg-amber-500', href: '/timeline' },
  { name: 'Latest Projects', icon: LayoutDashboard, color: 'bg-indigo-500', href: '/projects' },
];

const Dashboard = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Search overlay/header */}
      <div className="bg-white border-b px-6 py-4 sticky top-16 z-30">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                <LayoutDashboard className="h-6 w-6 text-white" />
             </div>
             <div>
                <h1 className="text-xl font-bold text-primary">Public Dashboard</h1>
                <p className="text-xs text-slate-500 font-medium whitespace-nowrap">Welcome to Veridian Knowledge Hub</p>
             </div>
          </div>
          <div className="relative w-full max-w-xl">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
             <input 
                type="text" 
                placeholder="Find a specific record, leader, or historical act..."
                className="w-full bg-slate-50 border-0 rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-accent transition-all"
             />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="bg-white p-6 rounded-3xl border hover:shadow-xl transition-all group flex flex-col items-center text-center"
                >
                  <div className={`h-12 w-12 rounded-2xl ${link.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <link.icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{link.name}</span>
                </Link>
              ))}
            </div>

            {/* Featured Historical Spotlight */}
            <div className="bg-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-10">
                  <Star className="h-32 w-32" />
               </div>
               <div className="relative z-10 max-w-lg">
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">Historical Spotlight</span>
                  <h2 className="text-3xl font-bold font-serif mb-4">The Veridite Accords of 1974</h2>
                  <p className="text-slate-300 mb-8 leading-relaxed">
                    A seminal document that defined the economic partnership between state regions and the sovereign treasury.
                  </p>
                  <button className="bg-accent text-white px-8 py-3 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-accent/90 transition-all">
                    Read Document <ArrowUpRight className="h-4 w-4" />
                  </button>
               </div>
            </div>

            {/* Recent Additions List */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-primary">Recent Archive Additions</h3>
                <Link to="/archive" className="text-sm font-bold text-accent hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: 'Governor Vance Inauguration Audio', type: 'Audio File', time: '2 hours ago' },
                  { title: 'Drafting of the Central Highway Map', type: 'Blueprint', time: '1 day ago' },
                  { title: 'Regional Assembly Proceedings (Q1 1982)', type: 'Document', time: '3 days ago' },
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-2xl border flex items-center justify-between group cursor-pointer hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-slate-500" />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-primary group-hover:text-accent transition-colors">{item.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{item.type}</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                       <Clock className="h-3 w-3" />
                       <span className="text-[10px] font-medium">{item.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
             {/* Stats Card */}
             <div className="bg-white p-8 rounded-[2rem] border shadow-sm">
                <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-6 border-b pb-4">State Statistics</h3>
                <div className="space-y-6">
                   {[
                     { label: 'Leaders Documented', value: '12', trend: '+2 this year' },
                     { label: 'Archived Files', value: '14,204', trend: '+124 new' },
                     { label: 'Verified Projects', value: '238', trend: '85% success' },
                   ].map((stat, idx) => (
                     <div key={idx}>
                        <p className="text-xs font-bold text-slate-500 mb-1">{stat.label}</p>
                        <div className="flex items-baseline justify-between">
                           <p className="text-2xl font-black text-primary">{stat.value}</p>
                           <p className="text-[10px] font-bold text-emerald-500">{stat.trend}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Did You Know? Card */}
             <div className="bg-accent rounded-[2rem] p-8 text-white">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-70">Historical Trivia</h4>
                <p className="text-lg font-serif mb-6 leading-relaxed">
                  "The first state treasury was actually housed in a repurposed primary school in the North Region for two years."
                </p>
                <button className="text-xs font-black uppercase tracking-widest border-b border-white hover:opacity-100 opacity-80 transition-opacity">
                   Explore More Trivia
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
