import { Routes, Route } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';
import Home from '../../pages/Home';
import Leistungen from '../../pages/Leistungen';
import UeberUns from '../../pages/UeberUns';
import Kontakt from '../../pages/Kontakt';
import Blog from '../../pages/Blog';
import Impressum from '../../pages/Impressum';
import Datenschutz from '../../pages/Datenschutz';
import LogistikTransport from '../../pages/branchen/Logistik';
import Handel from '../../pages/branchen/Handel';
import Dienstleistung from '../../pages/branchen/Dienstleistung';
import Gesundheitswesen from '../../pages/branchen/Gesundheitswesen';
import OeffentlicherSektor from '../../pages/branchen/OeffentlicherSektor';
import BavCheck from '../../pages/BavCheck';
import Urteilsradar from '../../pages/Urteilsradar';
import NotFound from '../../pages/NotFound';
import BlogArtikel from '../../pages/BlogArtikel';
import AIChatbot from '../AIChatbot';
import CookieBanner from '../CookieBanner';
import MobileStickyBar from './MobileStickyBar';

import ScrollToTopButton from '../ScrollToTopButton';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bav-check" element={<BavCheck />} />
          <Route path="/urteilsradar" element={<Urteilsradar />} />
          <Route path="/leistungen" element={<Leistungen />} />
          <Route path="/branchen/logistik-transport" element={<LogistikTransport />} />
          <Route path="/branchen/handel-einzelhandel" element={<Handel />} />
          <Route path="/branchen/dienstleistung-beratung" element={<Dienstleistung />} />
          <Route path="/branchen/gesundheitswesen" element={<Gesundheitswesen />} />
          <Route path="/branchen/oeffentlicher-sektor" element={<OeffentlicherSektor />} />
          <Route path="/ueber-uns" element={<UeberUns />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArtikel />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <AIChatbot />
      <CookieBanner />
      <MobileStickyBar />
      <ScrollToTopButton />
    </div>
  );
}
