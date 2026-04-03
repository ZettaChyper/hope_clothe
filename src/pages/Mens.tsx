import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import ClothingGrid from '../components/ClothingGrid';
import { Filter } from 'lucide-react';

export default function Mens({ clothing = [] }: { clothing?: any[] }) {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');

  const mensItems = useMemo(
    () => clothing.filter((item: any) => item.category === 'men'),
    [clothing],
  );

  const types = useMemo(
    () => ['All', ...Array.from(new Set(mensItems.map((item) => item.type).filter(Boolean)))],
    [mensItems],
  );
  const sizes = useMemo(
    () => ['All', ...Array.from(new Set(mensItems.flatMap((item) => item.sizes || [])))],
    [mensItems],
  );
  const colors = useMemo(
    () => ['All', ...Array.from(new Set(mensItems.flatMap((item) => item.colors || [])))],
    [mensItems],
  );

  const filteredItems = useMemo(() => {
    return mensItems.filter(item => {
      const matchType = selectedType === 'All' || item.type === selectedType;
      const matchSize = selectedSize === 'All' || (item.sizes && item.sizes.includes(selectedSize));
      const matchColor = selectedColor === 'All' || (item.colors && item.colors.includes(selectedColor));
      return matchType && matchSize && matchColor;
    });
  }, [mensItems, selectedType, selectedSize, selectedColor]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 pt-8 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-zinc-900 dark:text-white"
        >
          Men's Collection
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
        >
          Explore our latest arrivals designed for the modern man. 
          Premium fabrics, timeless cuts, and uncompromising quality.
        </motion.p>
      </div>

      {/* Filters */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 border-y border-zinc-200 dark:border-zinc-900 mb-8 gap-4 transition-colors duration-300">
          <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 uppercase tracking-widest text-sm font-semibold">
            <Filter className="h-4 w-4" />
            <span>Filter By</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <select 
              value={selectedType} 
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-300 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 uppercase tracking-wider transition-colors duration-300"
            >
              {types.map(type => (
                <option key={type as string} value={type as string}>{type === 'All' ? 'All Types' : type}</option>
              ))}
            </select>

            <select 
              value={selectedSize} 
              onChange={(e) => setSelectedSize(e.target.value)}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-300 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 uppercase tracking-wider transition-colors duration-300"
            >
              {sizes.map(size => (
                <option key={size as string} value={size as string}>{size === 'All' ? 'All Sizes' : size}</option>
              ))}
            </select>

            <select 
              value={selectedColor} 
              onChange={(e) => setSelectedColor(e.target.value)}
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-300 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 uppercase tracking-wider transition-colors duration-300"
            >
              {colors.map(color => (
                <option key={color as string} value={color as string}>{color === 'All' ? 'All Colors' : color}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <ClothingGrid items={filteredItems} />
    </div>
  );
}
