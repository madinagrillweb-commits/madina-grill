import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Madina Grill | Halal Grill Takeaway, London E1',
  description: 'Compact halal grill takeaway for grill, burgers, steaks, wings and biryani\'s. Vegetarian options, kids\' menu. Local delivery. 135 Cannon St Rd, London E1 2LX.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
