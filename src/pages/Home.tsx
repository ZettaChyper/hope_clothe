import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import ClothingGrid from '../components/ClothingGrid';

export default function Home({ clothing = [], categories = [] }: { clothing?: any[]; categories?: any[] }) {
  const featuredItems = useMemo(() => clothing.slice(0, 4), [clothing]);
  const newArrivals = useMemo(() => clothing.slice(4, 8), [clothing]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Hero Section */}
      <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1920&auto=format&fit=crop"
          alt="Hero Banner"
          className="absolute inset-0 h-full w-full object-cover object-top"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white mb-4"
          >
            New Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 max-w-lg text-lg md:text-xl text-zinc-100 font-medium"
          >
            Discover the latest trends in men's fashion.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/mens" 
              className="inline-block bg-white text-black px-10 py-4 text-sm font-bold uppercase tracking-wider transition-transform hover:scale-105"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Categories Section */}
      {categories.length > 0 && (
        <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 uppercase tracking-wide text-zinc-900 dark:text-white">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link key={category.id} to={`/mens?category=${category.name.toLowerCase()}`} className="group block text-center">
                <div className="relative overflow-hidden rounded-full aspect-square mb-4 bg-zinc-100 dark:bg-zinc-800">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 group-hover:text-black dark:group-hover:text-white transition-colors">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Featured Section */}
      <div className="bg-zinc-50 dark:bg-zinc-900/50 py-16 md:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 uppercase tracking-wide text-zinc-900 dark:text-white">Featured Products</h2>
          <ClothingGrid items={featuredItems} />
          <div className="mt-12 text-center">
            <Link to="/mens" className="inline-block border-2 border-zinc-900 dark:border-white text-zinc-900 dark:text-white px-8 py-3 text-sm font-bold uppercase tracking-wider hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
              View All
            </Link>
          </div>
        </div>
      </div>

      {/* New Arrivals Section */}
      <div className="py-16 md:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 uppercase tracking-wide text-zinc-900 dark:text-white">New Arrivals</h2>
          <ClothingGrid items={newArrivals} />
        </div>
      </div>
      
      {/* Promotional Banner */}
      <div className="relative h-[40vh] w-full overflow-hidden my-8">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1920&auto=format&fit=crop"
          alt="Promotional Banner"
          className="absolute inset-0 h-full w-full object-cover"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white mb-4">
            Summer Essentials
          </h2>
          <Link 
            to="/mens" 
            className="inline-block bg-white text-black px-8 py-3 text-sm font-bold uppercase tracking-wider transition-transform hover:scale-105 mt-4"
          >
            Discover
          </Link>
        </div>
      </div>
    </div>
  );
}
