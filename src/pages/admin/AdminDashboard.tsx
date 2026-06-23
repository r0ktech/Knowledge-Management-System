import { 
  Users, 
  Calendar, 
  FileText, 
  Briefcase, 
  TrendingUp, 
  Plus, 
  MoreVertical,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Leaders', value: '12', change: '+1', trend: 'up', icon: Users },
  { label: 'Historical Events', value: '85', change: '+5', trend: 'up', icon: Calendar },
  { label: 'Digital Documents', value: '1,204', change: '+42', trend: 'up', icon: FileText },
  { label: 'State Projects', value: '238', change: '-2', trend: 'down', icon: Briefcase },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">System Overview</h1>
          <p className="text-slate-500 mt-1">Manage Veridian State's historical and developmental records.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-bold bg-white text-slate-700 hover:bg-slate-50 transition-all">
            Export Records
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/95 transition-all shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" /> Add New Entry
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center text-primary border">
                <stat.icon className="h-5 w-5" />
              </div>
              <button className="text-slate-400 hover:text-primary">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-baseline justify-between mt-1">
              <h3 className="text-2xl font-black text-primary">{stat.value}</h3>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Table Area */}
        <div className="lg:col-span-2 bg-white rounded-2xl border shadow-sm overflow-hidden text-sm">
          <div className="p-6 border-b flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-primary flex items-center gap-2">
              <Activity className="h-4 w-4 text-accent" /> Recent System Activity
            </h3>
            <button className="text-xs font-bold text-accent hover:underline">View History</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest leading-none">
                  <th className="px-6 py-4">Action</th>
                  <th className="px-6 py-4">Target Record</th>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { action: 'Updated Biography', target: 'Alistair Vance', user: 'Admin_Sarah', time: '12m ago', status: 'Success' },
                  { action: 'Uploaded Document', target: 'Economic_Report_1992.pdf', user: 'Archivist_Jon', time: '1h ago', status: 'Success' },
                  { action: 'Created Event', target: 'Veridite Accords Hub', user: 'Admin_Sarah', time: '3h ago', status: 'Pending' },
                  { action: 'Modified Project', target: 'Coastal Expressway', user: 'Dev_Lee', time: '5h ago', status: 'Success' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-primary">{row.action}</td>
                    <td className="px-6 py-4 text-slate-500">{row.target}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-slate-200" />
                        <span className="text-xs">{row.user}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400">{row.time}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                        row.status === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar / Analytics */}
        <div className="space-y-8">
           <div className="bg-white p-8 rounded-2xl border shadow-sm overflow-hidden relative">
              <h3 className="font-bold text-primary mb-6">Archive Composition</h3>
              <div className="space-y-4">
                 {[
                   { label: 'Political', value: 45, color: 'bg-primary' },
                   { label: 'Economic', value: 30, color: 'bg-accent' },
                   { label: 'Social', value: 15, color: 'bg-slate-400' },
                   { label: 'Other', value: 10, color: 'bg-slate-200' },
                 ].map(item => (
                   <div key={item.label}>
                      <div className="flex justify-between text-xs font-bold mb-1">
                         <span className="text-slate-500">{item.label}</span>
                         <span className="text-primary">{item.value}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                         <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="bg-primary rounded-2xl p-8 text-white">
              <TrendingUp className="h-8 w-8 text-accent mb-4" />
              <h4 className="font-bold mb-2">Usage Insights</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                System traffic is up 24% this week. Most visited records: "Alistair Vance Biography".
              </p>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                 Generate Full Report
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
