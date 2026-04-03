import { motion } from 'motion/react';
import { Facebook, Instagram, Mail, Phone, MessageCircle } from 'lucide-react';

export default function Contact({ brandData }: { brandData: any }) {
  const whatsappUrl = brandData?.whatsapp 
    ? `https://wa.me/${brandData.whatsapp.replace(/[^0-9+]/g, '')}` 
    : '';

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 pt-16 md:pt-24 pb-32 transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 text-zinc-900 dark:text-white"
        >
          Get in Touch
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-16"
        >
          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-sm border border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-8">
              Contact Info
            </h2>
            <ul className="space-y-6 text-zinc-600 dark:text-zinc-400">
              {brandData?.phone && (
                <li className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
                  <a href={`tel:${brandData.phone}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors text-lg">
                    {brandData.phone}
                  </a>
                </li>
              )}
              {brandData?.email && (
                <li className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
                  <a href={`mailto:${brandData.email}`} className="hover:text-zinc-900 dark:hover:text-white transition-colors text-lg">
                    {brandData.email}
                  </a>
                </li>
              )}
              {whatsappUrl && (
                <li className="flex items-center gap-4">
                  <MessageCircle className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors text-lg">
                    WhatsApp Us
                  </a>
                </li>
              )}
            </ul>
            
            <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-zinc-500">
                Follow Us
              </h3>
              <div className="flex gap-6">
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <MessageCircle className="h-8 w-8" />
                  </a>
                )}
                {brandData?.facebook && (
                  <a href={brandData.facebook} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <Facebook className="h-8 w-8" />
                  </a>
                )}
                {brandData?.instagram && (
                  <a href={brandData.instagram} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                    <Instagram className="h-8 w-8" />
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-sm border border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-8">
              Send a Message
            </h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">Name</label>
                <input type="text" id="name" className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500 transition-colors" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">Email</label>
                <input type="email" id="email" className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500 transition-colors" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500 transition-colors"></textarea>
              </div>
              <button type="submit" className="w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest py-4 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
