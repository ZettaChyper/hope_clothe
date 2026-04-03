import { motion } from 'motion/react';

export default function ClothingGrid({ items, title }: { items: any[], title?: string }) {
  if (!items || items.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-zinc-500">No items available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      {title && (
        <h2 className="text-3xl font-bold uppercase tracking-tighter mb-12 text-center text-zinc-900 dark:text-white">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-sm">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-black/5 dark:bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
            <div className="mt-4 flex flex-col">
              <div className="flex justify-between items-start">
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
                  {item.name}
                </h3>
                {item.type && <span className="text-xs text-zinc-500 uppercase tracking-wider">{item.type}</span>}
              </div>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                {item.description}
              </p>
              
              {(item.sizes?.length > 0 || item.colors?.length > 0) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.colors?.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      {item.colors.map((color: string) => (
                        <span key={color} className="text-[10px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-800 px-1.5 py-0.5 rounded-sm">
                          {color}
                        </span>
                      ))}
                    </div>
                  )}
                  {item.sizes?.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      {item.sizes.map((size: string) => (
                        <span key={size} className="text-[10px] uppercase tracking-wider font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-900 px-1.5 py-0.5 rounded-sm">
                          {size}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
