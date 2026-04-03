import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 pt-16 md:pt-24 pb-32 transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 text-zinc-900 dark:text-white"
        >
          Our Story
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg dark:prose-invert mx-auto text-zinc-600 dark:text-zinc-400 font-light leading-relaxed space-y-8"
        >
          <p>
            Hope was born out of a desire for simplicity and purpose in everyday wear. 
            We believe that clothing should empower you, not distract you.
          </p>
          <p>
            Our mission is to create timeless, high-quality essentials that form the foundation 
            of a modern wardrobe. Every piece is designed with intention, focusing on premium 
            materials, precise cuts, and enduring style.
          </p>
          <p>
            We are committed to sustainable practices and ethical manufacturing, ensuring that 
            our impact on the world is as positive as our impact on your closet.
          </p>
          
          <div className="mt-16 pt-16 border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
            <h2 className="text-2xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white mb-6">
              The Philosophy
            </h2>
            <p className="text-xl italic text-zinc-500">
              "Less, but better."
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
