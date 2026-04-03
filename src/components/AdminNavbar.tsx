import { Link, useLocation } from 'react-router-dom';
import { LogOut, Globe, LayoutDashboard, Shirt, Tags, Settings } from 'lucide-react';

export default function AdminNavbar({ onLogout }: { onLogout: () => void }) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="w-full sticky top-0 z-50 bg-zinc-900 text-white shadow-md">
      <nav className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 mr-4">
              <LayoutDashboard className="h-6 w-6 text-zinc-300" />
              <span className="text-xl font-bold tracking-wider uppercase">Admin</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              <Link 
                to="/admin/products" 
                className={`flex items-center gap-2 px-3 py-2 rounded-sm text-sm font-medium uppercase tracking-wider transition-colors ${isActive('/admin/products') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'}`}
              >
                <Shirt className="h-4 w-4" />
                Products
              </Link>
              <Link 
                to="/admin/categories" 
                className={`flex items-center gap-2 px-3 py-2 rounded-sm text-sm font-medium uppercase tracking-wider transition-colors ${isActive('/admin/categories') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'}`}
              >
                <Tags className="h-4 w-4" />
                Categories
              </Link>
              <Link 
                to="/admin/brand" 
                className={`flex items-center gap-2 px-3 py-2 rounded-sm text-sm font-medium uppercase tracking-wider transition-colors ${isActive('/admin/brand') ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'}`}
              >
                <Settings className="h-4 w-4" />
                Brand Details
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className="flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors uppercase tracking-wider"
            >
              <Globe className="h-4 w-4" />
              View Site
            </Link>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors uppercase tracking-wider"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
