import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Adom Stores — Accra | Building Materials & Fashion (SAMPLE)',
  description:
    'Sample online shop demo: building materials and fashion with prices in cedis, cart, WhatsApp checkout and order tracking. SAMPLE data only.',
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
