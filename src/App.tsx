import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RoyalButton } from './components/RoyalButton';
import { LUXURY_EASE } from './components/ScrollReveal';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServicesPage } from './pages/ServicesPage';
import { fetchPublicBootstrap } from './utils/api';
import { fetchApprovedReviews } from './utils/supabaseApi';
import type { PageSlug, PublicBootstrapData } from './types';

const ROUTE_PATHS: Record<PageSlug, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  reviews: '/reviews',
  booking: '/booking',
  contact: '/contact',
};

function parsePageFromPathname(pathname: string): PageSlug {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.entries(ROUTE_PATHS) as [PageSlug, string][]).find(
    ([, path]) => path === clean,
  );
  return match ? match[0] : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageSlug>(() =>
    parsePageFromPathname(window.location.pathname),
  );
  const [data, setData] = useState<PublicBootstrapData | null>(null);
  const [loadError, setLoadError] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  const loadPublicData = useCallback(async () => {
    try {
      const [payload, approvedReviews] = await Promise.all([
        fetchPublicBootstrap(),
        fetchApprovedReviews().catch(() => []),
      ]);
      setData({
        ...payload,
        reviews: approvedReviews,
      });
      setLoadError('');
    } catch {
      setLoadError('Unable to load salon information right now. Please refresh the page.');
    }
  }, []);

  useEffect(() => {
    void loadPublicData();
  }, [loadPublicData]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(parsePageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((page: PageSlug) => {
    setCurrentPage(page);
    const nextPath = ROUTE_PATHS[page];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  }, []);

  const handleClearSelectedServices = useCallback(() => {
    setSelectedServiceIds([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#071B3A]">
        <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1 relative">
        {loadError && !data ? (
          <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
            <h1 className="font-brand text-3xl font-bold tracking-wide text-[#071B3A]">
              Make 4 Unisex Salon
            </h1>
            <p className="text-sm text-[#071B3A]/80">{loadError}</p>
            <RoyalButton
              icon="sparkles"
              onClick={() => void loadPublicData()}
            >
              Retry
            </RoyalButton>
          </div>
        ) : !data ? (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="h-96 bg-[#071B3A]/5 border border-[#071B3A]/10 rounded-sm animate-pulse" />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
            >
              {currentPage === 'home' && (
                <HomePage
                  experts={data.experts}
                  reviews={data.reviews}
                  onNavigate={navigateTo}
                />
              )}
              {currentPage === 'about' && <AboutPage experts={data.experts} />}
              {currentPage === 'services' && (
                <ServicesPage services={data.services} />
              )}
              {currentPage === 'reviews' && (
                <ReviewsPage
                  reviews={data.reviews}
                  services={data.services}
                  onReviewSubmitted={loadPublicData}
                />
              )}
              {currentPage === 'booking' && (
                <BookingPage
                  services={data.services}
                  settings={data.settings}
                  selectedServiceIds={selectedServiceIds}
                  onToggleService={handleToggleService}
                  onSetSelectedServiceIds={setSelectedServiceIds}
                  onClearSelectedServices={handleClearSelectedServices}
                />
              )}
              {currentPage === 'contact' && <ContactPage settings={data.settings} />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {data && <Footer settings={data.settings} onNavigate={navigateTo} />}
      </div>
    </MotionConfig>
  );
}
