import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ShoppingBasket } from 'lucide-react';
import { InstagramIcon } from './components/Illustrations';
import { FLAVORS, GALLERY_ITEMS, type Flavor } from './data/content';
import { Header } from './components/Header';
import { Hero, MarqueeRibbon } from './components/Hero';
import { FlavorExplorer } from './components/FlavorExplorer';
import { OriginSection } from './components/OriginSection';
import { ProcessSection } from './components/ProcessSection';
import { TrioBuilder } from './components/TrioBuilder';
import { GallerySection } from './components/GallerySection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import {
  LightboxModal,
  OrderModal,
  type LightboxItem,
} from './components/Modals';

const DEFAULT_TRIO = ['cabreuva', 'canelinha', 'jequitiba'];

export default function App() {
  const [selectedFlavorId, setSelectedFlavorId] = useState(FLAVORS[0].id);
  const [trioIds, setTrioIds] = useState<string[]>(DEFAULT_TRIO);
  const [orderOpen, setOrderOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  const notify = useCallback((message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 3800);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShowMobileCta(y > 520 && y < max - 650);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToId = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleAddFromExplorer = useCallback(
    (flavorId: string) => {
      if (trioIds.length >= 3) {
        notify('Seu trio já está completo — ajuste as garrafas na caixa abaixo.');
        scrollToId('monte-seu-trio');
        return;
      }
      const flavor = FLAVORS.find((f) => f.id === flavorId);
      setTrioIds((prev) => [...prev, flavorId]);
      notify(`${flavor?.name ?? 'Garrafa'} adicionada ao seu trio (${trioIds.length + 1}/3).`);
    },
    [trioIds.length, notify, scrollToId],
  );

  const handleAddInBuilder = useCallback(
    (flavorId: string) => {
      if (trioIds.length >= 3) {
        notify('Sua caixa já tem 3 garrafas. Remova uma para trocar o sabor.');
        return;
      }
      setTrioIds((prev) => [...prev, flavorId]);
    },
    [trioIds.length, notify],
  );

  const handleRemoveAt = useCallback((index: number) => {
    setTrioIds((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSetPreset = useCallback(
    (ids: string[]) => {
      setTrioIds(ids);
      notify('Sugestão aplicada! Você ainda pode trocar qualquer garrafa.');
    },
    [notify],
  );

  const openGalleryLightbox = useCallback((index: number) => {
    setLightbox({
      items: GALLERY_ITEMS.map((g) => ({
        src: g.src,
        alt: g.alt,
        title: g.title,
        caption: g.caption,
        tag: g.tag,
        postUrl: g.postUrl,
      })),
      index,
    });
  }, []);

  const openFlavorLightbox = useCallback((flavor: Flavor) => {
    setLightbox({
      items: [
        {
          src: flavor.realPhoto,
          alt: flavor.realPhotoAlt,
          title: flavor.name,
          caption: flavor.realPhotoCaption,
          tag: flavor.tag,
          postUrl: flavor.postUrl,
        },
      ],
      index: 0,
    });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightbox = useCallback((next: number) => {
    setLightbox((prev) => (prev ? { ...prev, index: next } : prev));
  }, []);

  const closeOrder = useCallback(() => setOrderOpen(false), []);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <Header trioCount={trioIds.length} />

      <main id="conteudo">
        <Hero />
        <MarqueeRibbon />
        <FlavorExplorer
          trioIds={trioIds}
          selectedId={selectedFlavorId}
          onSelectFlavor={setSelectedFlavorId}
          onAddToTrio={handleAddFromExplorer}
          onOpenRealPhoto={openFlavorLightbox}
        />
        <OriginSection />
        <ProcessSection />
        <TrioBuilder
          trioIds={trioIds}
          onAdd={handleAddInBuilder}
          onRemoveAt={handleRemoveAt}
          onSetPreset={handleSetPreset}
          onClear={() => setTrioIds([])}
          onCheckout={() => setOrderOpen(true)}
        />
        <GallerySection onOpenImage={openGalleryLightbox} />
        <FaqSection />
      </main>

      <Footer onSelectFlavor={setSelectedFlavorId} />

      <LightboxModal
        items={lightbox?.items ?? []}
        index={lightbox ? lightbox.index : null}
        onClose={closeLightbox}
        onChange={changeLightbox}
      />

      <OrderModal open={orderOpen} trioIds={trioIds} onClose={closeOrder} />

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="site-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28 }}
          >
            <CheckCircle2 size={19} />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMobileCta && !orderOpen && !lightbox && (
          <motion.div
            className="mobile-sticky-cta"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="mobile-sticky-trio"
              onClick={() => scrollToId('monte-seu-trio')}
              aria-label={`Ver meu trio, ${trioIds.length} de 3 garrafas`}
            >
              <ShoppingBasket size={19} />
              <span>{trioIds.length}/3</span>
            </button>
            <a
              href="#monte-seu-trio"
              className="btn btn-gold mobile-sticky-main"
            >
              <InstagramIcon size={18} />
              <span>{trioIds.length === 3 ? 'Pedir meu trio' : 'Montar meu trio'}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
