import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import WhatsAppButton from '@/components/WhatsAppButton';

const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-normal.woff2', weight: '300 600', style: 'normal' },
    { path: './fonts/cormorant-italic.woff2', weight: '300 600', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
});

const bodoniModa = localFont({
  src: [
    { path: './fonts/bodoni-moda-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = localFont({
  src: [
    { path: './fonts/dm-sans.woff2', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ovo = localFont({
  src: [
    { path: './fonts/ovo.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-ovo',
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
      'Where dermatology meets the mind. Expert skin care rooted in science, psychology, and compassion, by Dr. Shrea Kapoor, Mumbai.',
    images: [
      {
        url: 'https://www.skmdclinic.com/og-image.jpg',
        width: 1200,
        height: 630,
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
      'https://www.skmdclinic.com/og-image.jpg',
    ],
  },
  metadataBase: new URL('https://www.skmdclinic.com'),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "SK|MD Clinic",
  "description": "SK|MD Clinic offers expert dermatology, laser, aesthetic, and psychodermatology care in Juhu, Mumbai. Dr. Shrea Kapoor combines medical science with clinical psychology for whole-person skin health.",
  "url": "https://www.skmdclinic.com",
  "telephone": "+919084700127",
  "email": "shrea.kapoor@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "503-504 Royal Chambers, Gulmohar Road, Juhu",
    "addressLocality": "Mumbai",
    "addressRegion": "Maharashtra",
    "postalCode": "400049",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "11:00",
    "closes": "19:00"
  },
  "medicalSpecialty": ["Dermatology", "Psychodermatology"],
  "sameAs": [
    "https://www.instagram.com/dr.shreakapoor"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${bodoniModa.variable} ${ovo.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
