import { Landmark, Mail, Phone, MapPin, Globe, MessageSquare, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Landmark className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold tracking-tight">VERIDIAN STATE</span>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Official digital repository of the Veridian State. Preserving our history, 
              honoring our leaders, and documenting our journey for future generations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <MessageSquare className="h-5 w-5" />
              </a>
              <a href="#" className="text-primary-foreground/70 hover:text-accent transition-colors">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Leaders Directory', 'Historical Timeline', 'Digital Archive', 'Major Events', 'State Projects'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Resources</h3>
            <ul className="space-y-2">
              {['Research Access', 'Educational Kits', 'Media Downloads', 'Privacy Policy', 'Terms of Use'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-5 w-5 text-accent shrink-0" />
                <span>State Secretariat, Capital City, Veridian</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>+1 (555) 012-3456</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>archives@veridian.gov</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Veridian State Government. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
