import { Users, Calendar, FileText, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Leaders', value: '12', icon: Users },
  { label: 'Historical Events', value: '85+', icon: Calendar },
  { label: 'Archived Documents', value: '1.2k', icon: FileText },
  { label: 'Development Projects', value: '240', icon: Briefcase },
];

const StatsSection = () => {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="mx-auto flex max-w-xs flex-col gap-y-4 items-center"
            >
              <div className="rounded-2xl bg-secondary p-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <dt className="text-base leading-7 text-slate-600 font-medium">{stat.label}</dt>
              <dd className="order-first text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
