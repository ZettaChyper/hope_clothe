import React, { useState, useEffect } from 'react';
import { Trash2, Search } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

export default function AdminProducts() {
  const { token } = useOutletContext<{ token: string }>();
  const [clothingItems, setClothingItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'men',
    type: 'T-Shirts',
    description: '',
    sizes: '',
    colors: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const data = await res.json();
      setClothingItems(data.clothing || []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.description) {
      alert('Please fill in all required fields');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('name', newItem.name);
    formData.append('category', newItem.category);
    formData.append('type', newItem.type);
    formData.append('description', newItem.description);
    formData.append('sizes', newItem.sizes);
    formData.append('colors', newItem.colors);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const res = await fetch('/api/clothing', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      
      if (res.ok) {
        alert('Item added successfully!');
        setNewItem({ name: '', category: 'men', type: 'T-Shirts', description: '', sizes: '', colors: '' });
        setImageFile(null);
        const fileInput = document.getElementById('image') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        fetchData();
      } else {
        alert('Failed to add item');
      }
    } catch (err) {
      alert('Error adding item');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`/api/clothing/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchData();
      } else {
        alert('Failed to delete item');
      }
    } catch (err) {
      alert('Error deleting item');
    }
  };

  const filteredItems = clothingItems.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.name?.toLowerCase().includes(query) ||
      item.type?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 pb-32">
      <div className="flex justify-between items-center mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h1 className="text-3xl font-black uppercase tracking-tighter text-zinc-900 dark:text-white">Products</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300">
            <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-6">
              Add Clothing Item
            </h2>
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Name</label>
                <input
                  type="text"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                >
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Type (e.g., Shirts, Shorts)</label>
                <input
                  type="text"
                  value={newItem.type}
                  onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Sizes (comma separated)</label>
                <input
                  type="text"
                  value={newItem.sizes}
                  onChange={(e) => setNewItem({ ...newItem, sizes: e.target.value })}
                  placeholder="S, M, L, XL"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Colors (comma separated)</label>
                <input
                  type="text"
                  value={newItem.colors}
                  onChange={(e) => setNewItem({ ...newItem, colors: e.target.value })}
                  placeholder="Black, White, Navy"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Description</label>
                <textarea
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  rows={3}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Image</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full text-sm text-zinc-500 dark:text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-semibold file:bg-zinc-200 dark:file:bg-zinc-800 file:text-zinc-900 dark:file:text-white hover:file:bg-zinc-300 dark:hover:file:bg-zinc-700"
                />
              </div>
              <button
                type="submit"
                disabled={isUploading}
                className="w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-4 disabled:opacity-50"
              >
                {isUploading ? 'Uploading...' : 'Add Item'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white">
                Manage Inventory
              </h2>
              <div className="relative w-full sm:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by name or type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-zinc-500 transition-colors"
                />
              </div>
            </div>
            
            {filteredItems.length === 0 ? (
              <p className="text-zinc-500 text-sm">
                {clothingItems.length === 0 ? 'No items in inventory.' : 'No items match your search.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-400">
                  <thead className="text-xs uppercase bg-zinc-50 dark:bg-zinc-950 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th scope="col" className="px-4 py-3">Image</th>
                      <th scope="col" className="px-4 py-3">Name</th>
                      <th scope="col" className="px-4 py-3">Type</th>
                      <th scope="col" className="px-4 py-3">Sizes/Colors</th>
                      <th scope="col" className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="border-b border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950/50">
                        <td className="px-4 py-3">
                          <div className="h-12 w-12 rounded-sm overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                            <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium text-zinc-900 dark:text-white">{item.name}</td>
                        <td className="px-4 py-3 uppercase text-xs">{item.type || item.category}</td>
                        <td className="px-4 py-3 text-xs text-zinc-500">
                          {item.sizes?.length ? `Sizes: ${item.sizes.join(', ')}` : ''}
                          {item.sizes?.length && item.colors?.length ? <br/> : ''}
                          {item.colors?.length ? `Colors: ${item.colors.join(', ')}` : ''}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-red-500 hover:text-red-400 p-2"
                            title="Delete Item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
