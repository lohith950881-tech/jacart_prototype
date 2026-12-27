import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import DemoGuideModal from '../common/DemoGuideModal';

export default function StorefrontLayout() {
  const [demoGuideOpen, setDemoGuideOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1D1D1F]">
      <Navbar onOpenDemoGuide={() => setDemoGuideOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer onOpenDemoGuide={() => setDemoGuideOpen(true)} />
      <DemoGuideModal open={demoGuideOpen} onClose={() => setDemoGuideOpen(false)} />
    </div>
  );
}
