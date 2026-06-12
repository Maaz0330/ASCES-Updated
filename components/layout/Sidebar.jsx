import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Cpu, 
  Calculator, 
  BrainCircuit, 
  History, 
  Settings,
  Users
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Logo from '../ui/Logo';

const Sidebar = () => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Modules', href: '/modules', icon: Layers },
    { name: 'Tech Stack', href: '/tech-stack', icon: Cpu },
    { name: 'Estimation', href: '/estimation', icon: Calculator },
    { name: 'ML Prediction', href: '/ml-prediction', icon: BrainCircuit },
    { name: 'History', href: '/history', icon: History },
    { name: 'Admin Panel', href: '/admin', icon: Users },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="hidden border-r border-slate-200/20 bg-white/40 dark:border-slate-800/30 dark:bg-slate-950/40 backdrop-blur-xl md:flex md:w-64 md:flex-col transition-colors duration-700">
      <div className="flex h-16 items-center px-6 border-b border-slate-200/20 dark:border-slate-800/30">
        <Logo />
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/50"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0",
                    isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
