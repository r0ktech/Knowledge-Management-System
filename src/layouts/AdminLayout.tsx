import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Image as ImageIcon, 
  Briefcase, 
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
    { name: 'Manage Leaders', icon: Users, href: '/admin/leaders' },
    { name: 'Manage Events', icon: Calendar, href: '/admin/events' },
    { name: 'Digital Archive', icon: FileText, href: '/admin/documents' },
    { name: 'Media Gallery', icon: ImageIcon, href: '/admin/media' },
    { name: 'State Projects', icon: Briefcase, href: '/admin/projects' },
    { name: 'Settings', icon: Settings, href: '/admin/settings' },
  ];

  return (
    <div className="flex h-full w-64 flex-col bg-primary text-white">
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <Link to="/admin" className="text-xl font-bold tracking-tight text-accent">Admin Portal</Link>
      </div>
      
      <nav className="flex-1 space-y-1 px-4 py-6">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={cn(
              "flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors",
              location.pathname === item.href
                ? "bg-accent text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className="h-5 w-5" />
              {item.name}
            </div>
            {location.pathname === item.href && <ChevronRight className="h-4 w-4" />}
          </Link>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors">
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

const AdminLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <header className="flex h-16 items-center justify-between border-b bg-white px-8">
          <h2 className="text-lg font-semibold text-primary">System Administration</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Welcome, Administrator</span>
            <div className="h-8 w-8 rounded-full bg-accent" />
          </div>
        </header>
        <main className="p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
