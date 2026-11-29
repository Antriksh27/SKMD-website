'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const results = [
  {
    id: '001',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_77a36a562cf04a36b73a81d4bd1ed435~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_14e8c4c3fd8d4430b2c84018a3467b67~mv2.jpeg',
  },
  {
    id: '002',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_be274c0d8097490193f1761482877355~mv2.jpeg',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_45a1837036f94ab0b5a659bc004e19a2~mv2.jpeg',
    translateY: true,
  },
  {
    id: '003',
    category: 'Hair',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_da5434dcdbf14d488716e89c086a89c8~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_f3abd7b562954fe1962049c7b6319668~mv2.png',
  },
  {
    id: '004',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_bb3e46eaa7794007b6266a5d1525f42f~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_4c5c408a8b0a4bb4a1f9babbbb238236~mv2.png',
  },
  {
    id: '005',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_544d130b10e745eea740f2ad31ca980af003.jpg',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_2e761bedea4045a988b8fd83fcfabd31f003.jpg',
    translateY: true,
  },
  {
    id: '006',
    category: 'Hair',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_22f6df7e1c48482b8aeb811c93e33827~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_d45d83cadf95405ca51805aff0d24218~mv2.png',
  },
];

const Results = () => {
  return (
    <section id="results" className="min-h-[80vh] py-16 lg:py-24 bg-offwhite text-foreground">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 lg:mb-14 gap-6 relative">
          <div className="absolute top-0 left-0 w-[1px] h-10 bg-accent/40 hidden md:block" />
          <div className="space-y-4 md:pl-8">
            <h2 className="text-foreground">
              Clinical <br />
              <span className="text-accent font-accent">Transformations</span>
            </h2>
          </div>
          <div className="max-w-sm space-y-4 pt-1">
          </div>
        </div>

        {/* Asymmetric Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col ${result.translateY ? 'md:mt-10' : ''}`}
            >
              {/* Image Container with Soft Capsule Design */}
              <div className="aspect-[4/5] w-full overflow-hidden bg-white relative mb-8 shadow-2xl shadow-foreground/[0.05] rounded-[6rem] border border-accent/10 flex">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-1/2 h-full relative border-r border-background/20"
                >
                  <div className="absolute top-8 left-4 z-10 bg-black/40 text-white/90 px-2 py-1 text-[8px] uppercase tracking-[0.2em] rounded-sm backdrop-blur-sm">Before</div>
                  <Image 
                    src={result.beforeImage} 
                    alt={`Before ${result.id}`}
                    fill
                    className="object-cover contrast-[1.05]"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="w-1/2 h-full relative"
                >
                  <div className="absolute top-8 left-4 z-10 bg-black/40 text-white/90 px-2 py-1 text-[8px] uppercase tracking-[0.2em] rounded-sm backdrop-blur-sm">After</div>
                  <Image 
                    src={result.afterImage} 
                    alt={`After ${result.id}`}
                    fill
                    className="object-cover contrast-[1.05]"
                  />
                </motion.div>
              </div>
              
              {/* Details */}
              <div className="space-y-3">
                <div className="h-[1px] w-10 bg-accent group-hover:w-16 transition-all duration-700 origin-left" />
                <div className="flex flex-col gap-1">
                  <span className="text-accent text-[10px] tracking-[0.2em] uppercase">
                    Patient No. {result.id}
                  </span>
                  <h4 className="text-foreground text-base">
                    {result.category} Treatment
                  </h4>
                  <p className="text-foreground/50 text-[10px] uppercase tracking-widest pt-1">
                    Clinical Archive
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Area */}
        <div className="mt-10 pt-4 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-md">
            <p className="text-foreground/70 text-xs font-light leading-[1.6]">
              Each case is a testament to our philosophy of 'The Golden Offset', balancing medical science with the natural proportions of the individual.
            </p>
          </div>
          <motion.a 
            href="#gallery"
            whileHover={{ x: 10 }}
            className="flex items-center gap-3 group pb-1"
          >
            <span className="font-sans text-charcoal text-[8px] tracking-[0.2em] uppercase font-medium group-hover:text-accent transition-colors duration-300">
              View Full Archive
            </span>
            <div className="w-5 h-[1px] bg-charcoal group-hover:bg-accent transition-colors duration-300 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-t border-r border-charcoal group-hover:border-accent rotate-45 transition-colors duration-300" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Results;
