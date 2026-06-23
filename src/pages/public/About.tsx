import { Landmark, Map as MapIcon, ChevronRight } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Narrative Section */}
      <section className="bg-slate-50 py-24 px-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5">
           <MapIcon className="h-96 w-96" />
        </div>
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <span className="text-accent font-bold uppercase tracking-[0.4em] text-xs mb-4 block">State Profile</span>
            <h1 className="text-4xl md:text-6xl font-black text-primary font-serif mb-8 leading-tight">
              About the <span className="text-accent underline decoration-dotted underline-offset-8">Veridian State</span>
            </h1>
            <p className="text-xl text-slate-600 font-serif leading-relaxed italic">
              "A state forged in the fires of independence, built on the foundations of 
              industrial innovation and cultural unity."
            </p>
          </div>
        </div>
      </section>

      {/* History and Stats */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-primary font-serif">Origins & Heritage</h2>
              <p className="text-slate-600 leading-relaxed">
                Founded in July 1960, Veridian State emerged as a key economic hub following 
                the reorganization of the Central Territories. Under the leadership of its 
                first Governor, Dr. Alistair Vance, the state pioneered educational 
                reforms that still serve as the cornerstone of its success today.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our heritage is a tapestry of various regional cultures coming together 
                under a single banner of progress. The state motto, "Unity in Development," 
                reflects this shared journey.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="p-6 bg-slate-50 rounded-2xl border">
                  <p className="text-2xl font-black text-primary">64k sq km</p>
                  <p className="text-xs font-bold text-slate-400 uppercase">Total Area</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border">
                  <p className="text-2xl font-black text-primary">4.2M</p>
                  <p className="text-xs font-bold text-slate-400 uppercase">Population</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-accent border-dashed rounded-3xl opacity-30" />
              <img 
                src="https://images.unsplash.com/photo-1449156001931-82d161d2b85a?q=80&w=800&auto=format&fit=crop" 
                alt="Veridian Landscape" 
                className="w-full aspect-[4/3] object-cover rounded-2xl relative z-10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modern State Milestones */}
      <section className="bg-primary py-24 px-6 text-white overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold font-serif mb-16 text-center text-accent">State Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { year: '1960', title: 'State Proclamation', desc: 'Formal establishment and administrative independence.' },
              { year: '1985', title: 'Industrial Surge', desc: 'Opening of the first state-owned refineries and energy hubs.' },
              { year: '2012', title: 'Digital Transformation', desc: 'Launch of the Smart Veridian initiative for paperless governance.' },
            ].map((m, idx) => (
              <div key={idx} className="relative p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group">
                <span className="text-4xl font-black text-accent/20 absolute -top-4 left-4 group-hover:text-accent/40 transition-all font-serif">{m.year}</span>
                <h3 className="text-xl font-bold mb-4 relative z-10">{m.title}</h3>
                <p className="text-sm text-slate-300 relative z-10 leading-relaxed italic">
                  "{m.desc}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 text-center">
         <div className="mx-auto max-w-3xl space-y-8">
            <Landmark className="h-16 w-16 text-accent mx-auto" />
            <h2 className="text-4xl font-bold text-primary font-serif">Deepen Your Knowledge</h2>
            <p className="text-slate-600 text-lg">
              Explore the individual lives and events that have shaped this narrative in our 
              comprehensive digital archives.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-primary text-white rounded-full font-bold hover:scale-105 transition-transform">
                Visit Archives
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-full font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
                Download State Factbook <ChevronRight className="h-4 w-4" />
              </button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;
