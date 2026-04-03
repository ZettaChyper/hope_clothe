import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MessageCircle } from 'lucide-react';

export default function Footer({ brandData }: { brandData: any }) {
  const whatsappUrl = brandData?.whatsapp 
    ? `https://wa.me/${brandData.whatsapp.replace(/[^0-9+]/g, '')}` 
    : '';

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 py-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold uppercase tracking-tighter mb-4 text-zinc-900 dark:text-white">{brandData?.name || 'Hope'}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-xs">
              Elevating everyday essentials. Premium clothing designed for modern living.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-zinc-900 dark:text-zinc-200">Links</h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link to="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/mens" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Men's Collection</Link></li>
              <li><Link to="/about" className="hover:text-zinc-900 dark:hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-zinc-900 dark:text-zinc-200">Connect</h4>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {brandData?.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <a href={`tel:${brandData.phone}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors">{brandData.phone}</a>
                </li>
              )}
              {brandData?.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${brandData.email}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors">{brandData.email}</a>
                </li>
              )}
              <li className="flex items-center gap-4 mt-4">
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <MessageCircle className="h-5 w-5" />
                  </a>
                )}
                {brandData?.facebook && (
                  <a href={brandData.facebook} target="_blank" rel="noopener noreferrer" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                )}
                {brandData?.instagram && (
                  <a href={brandData.instagram} target="_blank" rel="noopener noreferrer" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <Instagram className="h-5 w-5" />
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-900 text-center text-xs text-zinc-500 dark:text-zinc-600 transition-colors duration-300">
          <p>&copy; {new Date().getFullYear()} {brandData?.name || 'Hope'} Clothing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
