import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Splash from '@/components/shared/Splash';
import MotionProvider from '@/components/shared/MotionProvider';
import AIChatWidget from '@/components/ai/AIChatWidget';

export default function MainLayout({ children }) {
  return (
    <MotionProvider>
      <Splash />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <AIChatWidget />
    </MotionProvider>
  );
}
