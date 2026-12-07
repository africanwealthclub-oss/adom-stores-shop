import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adom Stores — Accra | African Fashion (SAMPLE)',
  description:
    'Sample African fashion boutique demo: Ankara dresses, Kente, smocks, fabrics and accessories with prices in cedis, bag, WhatsApp checkout and order tracking. SAMPLE data only.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
