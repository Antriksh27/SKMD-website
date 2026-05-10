import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Dr. Shrea Kapoor | Psychodermatologist Mumbai | SK|MD Clinic',
  description: 'Dr. Shrea Kapoor is a Harvard-trained dermatologist and psychodermatologist in Juhu, Mumbai. MD, MA in Clinical Psychology, ESDaP Diploma. Treating skin from the inside out.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/about',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
