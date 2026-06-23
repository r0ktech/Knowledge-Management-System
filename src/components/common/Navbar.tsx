import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Landmark, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/cn';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Leaders', href: '/leaders' },
    { name: 'Archive', href: '/archive' },
    { name: 'Timeline', href: '/timeline' },
    { name: 'Events', href: '/events' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2">
              <Landmark className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-primary">VERIDIAN STATE</span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-accent">Knowledge Management System</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium transition-colors",
                    location.pathname === item.href
                      ? "text-accent border-b-2 border-accent"
                      : "text-primary/70 hover:text-accent"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-primary/70 hover:text-accent">
              <Search className="h-5 w-5" />
            </button>
            <Link 
              to="/admin" 
              className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-all hover:bg-primary/90"
            >
              <ShieldCheck className="h-4 w-4" />
              Admin Portal
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-primary hover:bg-secondary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "block px-3 py-2 text-base font-medium rounded-md",
                  location.pathname === item.href
                    ? "text-accent bg-secondary"
                    : "text-primary/70 hover:text-accent"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/admin"
              className="block px-3 py-2 text-base font-medium text-primary border-t mt-2"
              onClick={() => setIsOpen(false)}
            >
              Admin Portal
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
