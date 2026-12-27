import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackToTop from '@/components/layout/BackToTop';
import Splash from '@/components/shared/Splash';
import MotionProvider from '@/components/shared/MotionProvider';
import AIChatWidget from '@/components/ai/AIChatWidget';

export default function MainLayout({ children }) {
  return (
    <MotionProvider>
      <Splash />
      <div className="flex min-h-screen flex-col">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <AIChatWidget />
      <BackToTop />
    </MotionProvider>
  );
}
