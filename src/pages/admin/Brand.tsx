import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

export default function AdminBrand() {
  const { token } = useOutletContext<{ token: string }>();
  const [brandData, setBrandData] = useState({
    phone: '',
    email: '',
    facebook: '',
    instagram: '',
    whatsapp: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const data = await res.json();
      setBrandData(data.brand || { phone: '', email: '', facebook: '', instagram: '', whatsapp: '' });
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  const handleBrandUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/brand', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(brandData),
      });
      if (res.ok) {
        alert('Brand details updated successfully!');
      } else {
        alert('Failed to update brand details');
      }
    } catch (err) {
      alert('Error updating brand details');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 pb-32">
      <div className="flex justify-between items-center mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h1 className="text-3xl font-black uppercase tracking-tighter text-zinc-900 dark:text-white">Brand Details</h1>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300">
          <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-6">
            Update Information
          </h2>
          <form onSubmit={handleBrandUpdate} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Phone</label>
              <input
                type="text"
                value={brandData.phone}
                onChange={(e) => setBrandData({ ...brandData, phone: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={brandData.email}
                onChange={(e) => setBrandData({ ...brandData, email: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Facebook URL</label>
              <input
                type="url"
                value={brandData.facebook}
                onChange={(e) => setBrandData({ ...brandData, facebook: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Instagram URL</label>
              <input
                type="url"
                value={brandData.instagram}
                onChange={(e) => setBrandData({ ...brandData, instagram: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">WhatsApp Number (e.g., +1234567890)</label>
              <input
                type="text"
                value={brandData.whatsapp}
                onChange={(e) => setBrandData({ ...brandData, whatsapp: e.target.value })}
                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-semibold uppercase tracking-wider py-3 text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-4"
            >
              Save Details
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
