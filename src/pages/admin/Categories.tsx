import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

export default function AdminCategories() {
  const { token } = useOutletContext<{ token: string }>();
  const [categories, setCategories] = useState<any[]>([]);
  const [newCategory, setNewCategory] = useState({ name: '' });
  const [categoryImageFile, setCategoryImageFile] = useState<File | null>(null);
  const [isUploadingCategory, setIsUploadingCategory] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const data = await res.json();
      setCategories(data.categories || []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.name) {
      alert('Please provide a category name');
      return;
    }

    setIsUploadingCategory(true);
    const formData = new FormData();
    formData.append('name', newCategory.name);
    if (categoryImageFile) {
      formData.append('image', categoryImageFile);
    }

    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      
      if (res.ok) {
        alert('Category added successfully!');
        setNewCategory({ name: '' });
        setCategoryImageFile(null);
        const fileInput = document.getElementById('categoryImage') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        fetchData();
      } else {
        alert('Failed to add category');
      }
    } catch (err) {
      alert('Error adding category');
    } finally {
      setIsUploadingCategory(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      const res = await fetch(`/api/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchData();
      } else {
        alert('Failed to delete category');
      }
    } catch (err) {
      alert('Error deleting category');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 pb-32">
      <div className="flex justify-between items-center mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h1 className="text-3xl font-black uppercase tracking-tighter text-zinc-900 dark:text-white">Categories</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300">
            <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-6">
              Add Category
            </h2>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Category Name</label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-sm px-3 py-2 text-zinc-900 dark:text-white text-sm focus:outline-none focus:border-zinc-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1 uppercase tracking-wider">Image</label>
                <input
                  type="file"
                  id="categoryImage"
                  accept="image/*"
                  onChange={(e) => setCategoryImageFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full text-sm text-zinc-500 dark:text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-semibold file:bg-zinc-200 dark:file:bg-zinc-800 file:text-zinc-900 dark:file:text-white hover:file:bg-zinc-300 dark:hover:file:bg-zinc-700"
                />
              </div>
              <button
                type="submit"
                disabled={isUploadingCategory}
                className="w-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors mt-4 disabled:opacity-50"
              >
                {isUploadingCategory ? 'Uploading...' : 'Add Category'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-sm border border-zinc-200 dark:border-zinc-800 shadow-sm transition-colors duration-300">
            <h2 className="text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-6">
              Manage Categories
            </h2>
            
            {categories.length === 0 ? (
              <p className="text-zinc-500 text-sm">No categories found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-zinc-600 dark:text-zinc-400">
                  <thead className="text-xs uppercase bg-zinc-50 dark:bg-zinc-950 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th scope="col" className="px-4 py-3">Image</th>
                      <th scope="col" className="px-4 py-3">Name</th>
                      <th scope="col" className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat.id} className="border-b border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-950/50">
                        <td className="px-4 py-3">
                          <div className="h-12 w-12 rounded-sm overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                            <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium text-zinc-900 dark:text-white uppercase tracking-wider">{cat.name}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="text-red-500 hover:text-red-400 p-2"
                            title="Delete Category"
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
