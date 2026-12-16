import type { ReactNode } from 'react';
import { FloatingWhatsapp } from '../common/FloatingWhatsapp';
import { MobileActionBar } from '../common/MobileActionBar';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#F7F5F0] text-[#252B29]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {/* Reserves space for the fixed mobile action bar so the footer stays reachable */}
      <div
        aria-hidden="true"
        className="bg-[#174C3C] sm:hidden"
        style={{ height: 'calc(64px + env(safe-area-inset-bottom))' }}
      />
      <MobileActionBar />
      <FloatingWhatsapp />
    </div>
  );
}
