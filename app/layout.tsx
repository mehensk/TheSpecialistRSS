// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Specialist - Realty Solutions & Services | Licensed Real Estate Broker',
  description:
    'Licensed real estate brokerage specializing in sales, rentals, and documentation in Metro Manila and nearby cities. Contact us for a consultation.',
  keywords: 'real estate, broker, Metro Manila, Philippines, property sales, rentals, title transfer',
  authors: [{ name: 'The Specialist Realty' }],
  themeColor: '#0f172a',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Optional: Add client-side scripts here if needed */}
      </body>
    </html>
  );
}