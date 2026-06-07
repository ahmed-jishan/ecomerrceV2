import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AdminAuthProvider } from '@/context/AdminAuthContext';
import Navbar from '@/components/Navbar';
import { Toaster } from 'react-hot-toast';
import FloatingCartButton from '@/components/FloatingCartButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'LuxeStore | Premium E-commerce',
  description: 'Shop the best products online at LuxeStore. Premium quality products with fast delivery.',
  keywords: ['ecommerce', 'online shopping', 'premium products', 'fashion', 'electronics'],
  openGraph: {
    title: 'LuxeStore | Premium E-commerce',
    description: 'Shop the best products online at LuxeStore.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <AdminAuthProvider>
          <CartProvider>
            <Navbar />
            <main className="min-h-screen pt-16 lg:pt-20">
              {children}
            </main>
            <FloatingCartButton />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#1a1a1a',
                  color: '#fff',
                  borderRadius: '12px',
                },
              }}
            />
          </CartProvider>
        </AdminAuthProvider>
      </body>
    </html>
  );
}
