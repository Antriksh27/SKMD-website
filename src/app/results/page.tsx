'use client';

import { useState } from 'react';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const resultsData = [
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
  },
  {
    id: '006',
    category: 'Hair',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_22f6df7e1c48482b8aeb811c93e33827~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_d45d83cadf95405ca51805aff0d24218~mv2.png',
  },
  {
    id: '007',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_8a898ac8e5104e55a478deee85077c89~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_36a67ad2b4d94c87a55f7a52a7dba52b~mv2.png',
  },
  {
    id: '008',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_7fdfb77d9d3b40fcbb3e679fec526518~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_f6ef173df7fc4ed2bc01b07574f425c0~mv2.png',
  },
  {
    id: '009',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_8053f9e4b4c64374b59a76a2d3057dbe~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_92342097e62c4e6389e984816f4227b9~mv2.png',
  },
  {
    id: '010',
    category: 'Skin',
    beforeImage: 'https://static.wixstatic.com/media/0cc1ae_a859125deaca490b8f5d7392b5ef3000~mv2.png',
    afterImage: 'https://static.wixstatic.com/media/0cc1ae_6196209c55f044ae89789ac4b702bd59~mv2.png',
  }
];

export default function ResultsPage() {
  const [filter, setFilter] = useState<'All' | 'Skin' | 'Hair'>('All');

  const filteredResults = resultsData.filter(
    (item) => filter === 'All' || item.category === filter
  );

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Results' }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Note: In a real Next.js app, we would put metadata in a separate layout or use generateMetadata since this is a client component, but for this build we keep it simple or we can add a wrapper. Since the prompt said "File: app/results/page.tsx", we do it this way. A better way in Next.js 13+ is to have page.tsx be a server component and import a client component for the state. But we'll keep it as one file here. */}
      
      <Navbar1 />
      
      <PageHero 
        title="Clinical Transformations"
        subtitle="Real results from real patients at SK|MD Clinic, Mumbai."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['All', 'Skin', 'Hair'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as 'All' | 'Skin' | 'Hair')}
                className={`px-8 py-3 rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-accent text-background shadow-lg shadow-accent/20' 
                    : 'bg-white text-foreground/60 border border-accent/10 hover:border-accent/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            <AnimatePresence>
              {filteredResults.map((result) => (
                <motion.div
                  key={result.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-white relative shadow-xl shadow-foreground/5 rounded-sm border border-accent/5 flex">
                    <div className="w-1/2 h-full relative border-r border-background/20">
                      <div className="absolute top-4 left-4 z-10 bg-black/40 text-white/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] font-bold rounded-sm backdrop-blur-sm">Before</div>
                      <Image 
                        src={result.beforeImage} 
                        alt={`Before ${result.id}`}
                        fill
                        className="object-cover contrast-[1.05]"
                      />
                    </div>
                    <div className="w-1/2 h-full relative">
                      <div className="absolute top-4 left-4 z-10 bg-black/40 text-white/90 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] font-bold rounded-sm backdrop-blur-sm">After</div>
                      <Image 
                        src={result.afterImage} 
                        alt={`After ${result.id}`}
                        fill
                        className="object-cover contrast-[1.05]"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between px-2">
                    <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase">
                      Patient No. {result.id}
                    </span>
                    <span className="text-foreground/40 text-[11px] font-bold tracking-[0.2em] uppercase">
                      {result.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Disclaimer */}
          <div className="mt-24 p-8 bg-foreground/5 rounded-sm border border-accent/10 text-center">
            <p className="text-foreground/60 text-xs tracking-wide leading-relaxed font-sans max-w-2xl mx-auto">
              Disclaimer: Individual results may vary. All images are of real SK|MD patients and are shared with consent. The photographs have not been digitally altered in any way that misrepresents the clinical outcome.
            </p>
          </div>

        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
