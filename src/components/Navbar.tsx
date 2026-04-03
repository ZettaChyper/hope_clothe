import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from './ThemeProvider';

export default function Navbar({ brandData }: { brandData: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <header className="w-full sticky top-0 z-50 transition-colors duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black py-2 text-center text-xs font-medium tracking-wide">
        FREE SHIPPING ON ORDERS OVER $100
      </div>

      {/* Main Navbar */}
      <nav className="bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white focus:outline-none transition-colors"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>

            {/* Desktop Navigation (Left) */}
            <div className="hidden md:flex flex-1 items-center justify-start space-x-8">
              <Link to="/" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider transition-colors">Home</Link>
              <Link to="/mens" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider transition-colors">Men's</Link>
              <Link to="/about" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider transition-colors">About</Link>
              <Link to="/contact" className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider transition-colors">Contact</Link>
            </div>

            {/* Logo (Center) */}
            <div className="flex flex-1 justify-center md:flex-none">
              <Link to="/" className="text-3xl font-black tracking-tighter uppercase text-zinc-900 dark:text-white">
                {brandData?.name || 'HOPE'}
              </Link>
            </div>

            {/* Icons (Right) */}
            <div className="flex flex-1 items-center justify-end space-x-4 md:space-x-6">
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <div className="space-y-1 px-4 pb-4 pt-2">
              <Link to="/" onClick={() => setIsOpen(false)} className="block rounded-md py-3 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider">Home</Link>
              <Link to="/mens" onClick={() => setIsOpen(false)} className="block rounded-md py-3 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider">Men's</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block rounded-md py-3 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider">About</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block rounded-md py-3 text-base font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white uppercase tracking-wider">Contact</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
