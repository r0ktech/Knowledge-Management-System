import { useParams, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Calendar, 
  MapPin, 
  Landmark, 
  Award, 
  FileText, 
  Image as ImageIcon,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { leaders } from '../../data/mockData';

const LeaderProfile = () => {
  const { id } = useParams<{ id: string }>();
  const leader = leaders.find(l => l.id === id);

  if (!leader) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary">Leader Not Found</h2>
          <Link to="/leaders" className="text-accent underline mt-4 block">Return to Directory</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Back button and hero background */}
      <div className="h-64 md:h-96 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,#D4AF37,transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-6 pt-10">
          <Link to="/leaders" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
            <ChevronLeft className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" />
            Back to Directory
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 -mt-32 md:-mt-48 relative z-10">
          {/* Left Column: Portrait & Quick Stats */}
          <div className="lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-2 rounded-3xl shadow-2xl border mb-8"
            >
              <img 
                src={leader.photo} 
                alt={leader.name} 
                className="w-full aspect-[4/5] object-cover rounded-2xl shadow-inner"
              />
            </motion.div>
            
            <div className="bg-slate-50 p-8 rounded-3xl border space-y-6">
              <h3 className="text-sm font-bold text-primary uppercase tracking-widest border-b pb-4">Key Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Calendar className="h-5 w-5 text-accent shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Tenure</p>
                    <p className="text-sm font-medium text-primary">{leader.tenure}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Landmark className="h-5 w-5 text-accent shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Era</p>
                    <p className="text-sm font-medium text-primary">{leader.era}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-accent shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Affiliation</p>
                    <p className="text-sm font-medium text-primary">{leader.party}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Content */}
          <div className="lg:flex-1 pt-12 md:pt-48">
            <div className="mb-12">
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-sm block mb-4">{leader.position}</span>
              <h1 className="text-4xl md:text-6xl font-black text-primary font-serif leading-tight">{leader.name}</h1>
            </div>

            <div className="space-y-16">
              {/* Biography Section */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-2xl font-bold text-primary font-serif">Biography</h2>
                  <div className="h-px bg-slate-200 flex-1" />
                </div>
                <p className="text-lg text-slate-600 leading-relaxed font-serif italic mb-8">
                  "{leader.bio}"
                </p>
                <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
                  <p>
                    During his administration, {leader.name} championed several initiatives that helped define the state's path. 
                    His leadership was characterized by a focus on long-term sustainability and infrastructural development.
                  </p>
                  <p>
                    Born into a family of civil servants, his journey to leadership was marked by a commitment to public service 
                    and institutional reform. He previously served in various capacities before assuming the role of {leader.position}.
                  </p>
                </div>
              </section>

              {/* Achievements Section */}
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-2xl font-bold text-primary font-serif">Key Achievements</h2>
                  <div className="h-px bg-slate-200 flex-1" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {leader.achievements.map((achievement, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border hover:border-accent/40 transition-all group">
                      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-white shrink-0 group-hover:bg-accent transition-colors">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-bold text-primary">{achievement}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Related Resources Tabs (Placeholder for Documents/Media) */}
              <section className="bg-primary rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <FileText className="h-32 w-32" />
                </div>
                <div className="relative z-10 max-w-2xl">
                  <h2 className="text-2xl font-bold font-serif mb-4 text-accent">Archival Resources</h2>
                  <p className="text-slate-300 mb-8">
                    Explore speeches, official reports, and photographs from the {leader.name} administration.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">
                      <FileText className="h-4 w-4" /> 12 Documents
                    </button>
                    <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-bold transition-all">
                      <ImageIcon className="h-4 w-4" /> 24 Photographs
                    </button>
                    <Link to="#" className="flex items-center gap-2 text-accent text-sm font-bold ml-auto hover:gap-3 transition-all">
                      Full Archive <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderProfile;
