'use client';

import { useState, type CSSProperties } from 'react';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import { Compare } from '@/components/ui/compare';
import { motion, AnimatePresence } from 'framer-motion';

interface ResultItem {
  id: string;
  category: 'Skin' | 'Hair';
  title: string;
  beforeImage: string;
  afterImage: string;
  firstImageStyle?: CSSProperties;
  secondImageStyle?: CSSProperties;
}

const resultsData: ResultItem[] = [
  {
    id: '01',
    category: 'Skin',
    title: 'Submental Mole Removal',
    beforeImage: '/Results/Skin/Before_ Neck Skin and Mole Close-Up.png',
    afterImage: '/Results/Skin/After Neck Skin and Mole Close-Up.png',
    firstImageStyle: { transform: 'translate(0%, 0%) scale(1.25)' },
    secondImageStyle: { transform: 'translate(0%, -7.0%) scale(1.22)' },
  },
  {
    id: '02',
    category: 'Skin',
    title: 'Acne Scar Revision',
    beforeImage: '/Results/Skin/Before_ Close-Up Acne Scarring.png',
    afterImage: '/Results/Skin/After_ Close-Up Acne Scarring.png',
    firstImageStyle: { transform: 'translate(0%, -4.0%) scale(1.15)' },
    secondImageStyle: { transform: 'translate(0%, -4.0%) scale(1.18)' },
  },
  {
    id: '03',
    category: 'Skin',
    title: 'Inflammatory Acne Care',
    beforeImage: '/Results/Skin/before_acne_case_eyes_blurred.png',
    afterImage: '/Results/Skin/after_acne_case_eyes_blurred.png',
    firstImageStyle: { transform: 'translate(0%, -7.0%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(0%, -1.5%) scale(1.25)' },
  },
  {
    id: '04',
    category: 'Skin',
    title: 'Acne & Tone Correction',
    beforeImage: '/Results/Skin/before_image_eyes_blurred.png',
    afterImage: '/Results/Skin/after_image_eyes_blurred.png',
    firstImageStyle: { transform: 'translate(1.5%, -6.5%) scale(1.24)' },
    secondImageStyle: { transform: 'translate(-1.5%, -1.5%) scale(1.15)' },
  },
  {
    id: '05',
    category: 'Skin',
    title: 'Nasal Growth Removal',
    beforeImage: '/Results/Skin/Clinical Nose Texture Before Treatment.png',
    afterImage: '/Results/Skin/Clinical Nose Texture after Treatment.png',
    firstImageStyle: { transform: 'translate(3.5%, -5.5%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(-4.0%, -1.5%) scale(1.17)' },
  },
  {
    id: '06',
    category: 'Skin',
    title: 'Cheek Acne & Scar Care',
    beforeImage: '/Results/Skin/Clinical Skincare Before Portrait.png',
    afterImage: '/Results/Skin/Clinical Skincare After Portrait.png',
    firstImageStyle: { transform: 'translate(-1.5%, -6.5%) scale(1.38)' },
    secondImageStyle: { transform: 'translate(1.5%, -5.0%) scale(1.12)' },
  },
  {
    id: '07',
    category: 'Skin',
    title: "Crow's Feet & Renewal",
    beforeImage: '/Results/Skin/Skincare Before Portrait.png',
    afterImage: '/Results/Skin/Skincare After Portrait.png',
    firstImageStyle: { transform: 'translate(2.5%, -6.5%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(-2.5%, -5.0%) scale(1.20)' },
  },
  {
    id: '08',
    category: 'Hair',
    title: 'Chin & Neck Hair Reduction',
    beforeImage: '/Results/Hair/before_chin_neck_case.png',
    afterImage: '/Results/Hair/after_chin_neck_case.png',
    firstImageStyle: { transform: 'translate(0%, -4.0%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(4.0%, -5.0%) scale(1.18)' },
  },
  {
    id: '09',
    category: 'Hair',
    title: 'Crown Hair Restoration',
    beforeImage: '/Results/Hair/before_hair_loss_case.png',
    afterImage: '/Results/Hair/after_hair_loss_case.png',
    firstImageStyle: { transform: 'translate(-1.0%, -4.5%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(1.0%, -3.5%) scale(1.18)' },
  },
  {
    id: '10',
    category: 'Hair',
    title: 'Scalp Health Recovery',
    beforeImage: '/Results/Hair/before_scalp_case.png',
    afterImage: '/Results/Hair/after_scalp_case.png',
    firstImageStyle: { transform: 'translate(0%, -4.5%) scale(1.18)' },
    secondImageStyle: { transform: 'translate(0%, -4.5%) scale(1.18)' },
  },
];

const tabs: Array<'All' | 'Skin' | 'Hair'> = ['All', 'Skin', 'Hair'];

export default function ResultsPage() {
  const [filter, setFilter] = useState<'All' | 'Skin' | 'Hair'>('All');

  const filteredResults = resultsData.filter(
    (item) => filter === 'All' || item.category === filter
  );

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Results' },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />

      <PageHero
        title="Clinical Transformations"
        subtitle="Real results from real patients at SK|MD Clinic, Mumbai."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-10 sm:py-12 lg:py-20">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Clinical results categories"
            className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-10 sm:mb-16"
          >
            {tabs.map((cat) => {
              const count =
                cat === 'All'
                  ? resultsData.length
                  : resultsData.filter((item) => item.category === cat).length;

              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 sm:px-8 py-2.5 sm:py-3 rounded-full font-heading text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300 ${
                    filter === cat
                      ? 'bg-accent text-background shadow-lg shadow-accent/20'
                      : 'bg-white text-foreground/60 border border-accent/15 hover:border-accent/40'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Aligned Slider Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl mx-auto items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredResults.map((result) => (
                <motion.div
                  key={result.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col w-full bg-white/70 border border-accent/15 rounded-3xl sm:rounded-[2rem] p-2.5 sm:p-3.5 shadow-sm hover:shadow-md transition-shadow duration-500"
                >
                  <div className="p-1.5 sm:p-2 rounded-[1.25rem] sm:rounded-[1.5rem] bg-accent w-full shadow-inner">
                    <Compare
                      firstImage={result.beforeImage}
                      secondImage={result.afterImage}
                      firstImageClassName="object-cover object-center"
                      secondImageClassname="object-cover object-center"
                      firstImageStyle={result.firstImageStyle}
                      secondImageStyle={result.secondImageStyle}
                      showLabels
                      className="w-full aspect-[4/5] h-auto rounded-2xl"
                      slideMode="hover"
                    />
                  </div>

                  <div className="px-2 pt-3.5 sm:pt-4 pb-2 flex flex-col gap-1.5 sm:gap-2 text-left">
                    <div className="flex items-center justify-between text-[10px] font-heading tracking-[0.2em] uppercase text-accent">
                      <span>Case {result.id}</span>
                      <span className="text-foreground/50">{result.category}</span>
                    </div>
                    <div className="w-8 h-[1px] bg-accent/40" />
                    <h3 className="text-sm md:text-base font-heading tracking-[0.12em] text-foreground truncate">
                      {result.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Disclaimer */}
          <div className="mt-12 sm:mt-24 p-5 sm:p-8 bg-foreground/5 rounded-sm border border-accent/10 text-center max-w-6xl mx-auto">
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
