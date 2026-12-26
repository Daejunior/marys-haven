import Navbar from './Navbar';
import Footer from './Footer';
import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}