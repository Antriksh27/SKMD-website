import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Bodoni_Moda } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  style: ['italic'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SK|MD Clinic – Mindful Dermatology | Dr. Shrea Kapoor, Mumbai',
  description:
    'SK|MD Clinic offers expert dermatology, laser, aesthetic, and psychodermatology care in Juhu, Mumbai. Dr. Shrea Kapoor (MD, MA, LLB) combines medical science with clinical psychology for whole-person skin health.',
  keywords: [
    'dermatologist Mumbai',
    'psychodermatology',
    'skin clinic Juhu',
    'Dr. Shrea Kapoor',
    'laser dermatology',
    'acne treatment Mumbai',
    'mindful dermatology',
    'SK MD clinic',
  ],
  authors: [{ name: 'Dr. Shrea Kapoor' }],
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.skmdclinic.com/' },
  openGraph: {
    type: 'website',
    url: 'https://www.skmdclinic.com/',
    title: 'SK|MD Clinic – Mindful Dermatology | Dr. Shrea Kapoor',
    description:
      'Where dermatology meets the mind. Expert skin care rooted in science, psychology, and compassion — by Dr. Shrea Kapoor, Mumbai.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 800,
        alt: 'SK|MD Clinic – Mindful Dermatology',
      },
    ],
    locale: 'en_IN',
    siteName: 'SK|MD Clinic',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SK|MD Clinic – Mindful Dermatology',
    description: 'Expert dermatology, laser, and psychodermatology care in Juhu, Mumbai.',
    images: [
      'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dermatology',
  name: 'SK|MD Clinic',
  alternateName: 'SKMD Clinic',
  description:
    'Mindful dermatology clinic combining medical, laser, and aesthetic dermatology with clinical psychology.',
  url: 'https://www.skmdclinic.com',
  telephone: '+919084700127',
  email: 'shrea.kapoor@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '503-504 Royal Chambers, Gulmohar Rd, Juhu',
    addressLocality: 'Mumbai',
    postalCode: '400049',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '20:00',
  },
  medicalSpecialty: ['Dermatology', 'Psychodermatology'],
  physician: {
    '@type': 'Physician',
    name: 'Dr. Shrea Kapoor',
    description: 'MD, MA, LLB – Specialist in Dermatology and Psychodermatology',
    alumniOf: 'Harvard Mind-Body Institute',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${bodoniModa.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
