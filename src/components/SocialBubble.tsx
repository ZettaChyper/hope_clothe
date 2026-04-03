import React, { useState } from 'react';
import { MessageCircle, Facebook, Instagram, X } from 'lucide-react';

export default function SocialBubble({ brandData }: { brandData: any }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!brandData) return null;

  // Clean WhatsApp number to only contain digits and '+'
  const whatsappUrl = brandData.whatsapp 
    ? `https://wa.me/${brandData.whatsapp.replace(/[^0-9+]/g, '')}` 
    : '';

  const hasSocials = whatsappUrl || brandData.facebook || brandData.instagram;

  if (!hasSocials) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
      {isOpen && (
        <div className="flex flex-col space-y-3 mb-2 animate-in slide-in-from-bottom-4 fade-in duration-200">
          {whatsappUrl && (
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:bg-[#128C7E] transition-transform hover:scale-110 flex items-center justify-center"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="h-6 w-6" />
            </a>
          )}
          {brandData.facebook && (
            <a 
              href={brandData.facebook} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[#1877F2] text-white p-3 rounded-full shadow-lg hover:bg-[#166FE5] transition-transform hover:scale-110 flex items-center justify-center"
              title="Visit Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
          )}
          {brandData.instagram && (
            <a 
              href={brandData.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
              title="Visit Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
          )}
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 p-4 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center justify-center"
        title="Contact Us"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
