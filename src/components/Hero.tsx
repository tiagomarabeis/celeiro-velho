import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Flame, Leaf, MapPin, Wine } from 'lucide-react';
import { INSTAGRAM_DM } from '../data/content';
import { InstagramIcon, CaneLineArt, RotatingSeal } from './Illustrations';
import { Magnetic } from './Ui';

const MOTES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 17) % 96}%`,
  size: 2 + (i % 3),
  duration: 7 + (i % 6) * 1.4,
  delay: (i % 7) * 0.7,
}));

const MARQUEE_ITEMS = [
  'Sabor autêntico do interior',
  'Produção artesanal',
  'Piacatu — São Paulo',
  'Cana-de-açúcar',
  'Barris de cabreúva e jequitibá',
  'Garrafa 500 ml',
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgWordX = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 90, damping: 22 });
  const smy = useSpring(my, { stiffness: 90, damping: 22 });
  const polaroidX = useTransform(smx, [-1, 1], [-14, 14]);
  const polaroidY = useTransform(smy, [-1, 1], [-10, 10]);
  const sealX = useTransform(smx, [-1, 1], [10, -10]);
  const sealY = useTransform(smy, [-1, 1], [8, -8]);
  const archX = useTransform(smx, [-1, 1], [-6, 6]);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  }

  const lineAnim = (delay: number) => ({
    initial: reduce ? false : { y: '112%' },
    animate: { y: '0%' },
    transition: { duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="hero-section"
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-title"
    >
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />
      <CaneLineArt className="hero-cane-art" />

      <motion.div className="hero-ghost-word" style={{ x: bgWordX }} aria-hidden="true">
        CELEIRO
      </motion.div>

      {!reduce && (
        <div className="hero-motes" aria-hidden="true">
          {MOTES.map((m, i) => (
            <motion.span
              key={i}
              className="mote"
              style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
              animate={{
                y: [0, -42, 0],
                x: [0, 14, -8, 0],
                opacity: [0.12, 0.7, 0.12],
              }}
              transition={{ duration: m.duration, delay: m.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}

      <div className="container-wide hero-container">
        <motion.div className="hero-copy" style={{ y: textY }}>
          <motion.div
            className="hero-location-pill"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="live-dot" aria-hidden="true" />
            <MapPin size={14} />
            <span>Piacatu-SP · Sítio Nossa Senhora do Rosário</span>
          </motion.div>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line-mask">
              <motion.span className="hero-line-inner" {...lineAnim(0.08)}>
                Sabor
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span className="hero-line-inner hero-accent-word" {...lineAnim(0.2)}>
                autêntico
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span className="hero-line-inner" {...lineAnim(0.32)}>
                do interior.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5 }}
          >
            Cachaça artesanal feita em Piacatu, com cana-de-açúcar, tempo de madeira e o cuidado de uma produção de família. Direta do sítio para a sua mesa.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.62 }}
          >
            <Magnetic>
              <a href="#sabores" className="btn btn-gold btn-lg">
                <span>Descobrir os sabores</span>
                <ArrowRight size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={INSTAGRAM_DM}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass btn-lg"
              >
                <InstagramIcon size={19} />
                <span>Chamar no direct</span>
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero-proof-row"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
          >
            <div className="hero-proof-item">
              <Leaf size={17} />
              <div>
                <strong>Produção artesanal</strong>
                <span>Feita no sítio</span>
              </div>
            </div>
            <div className="hero-proof-divider" aria-hidden="true" />
            <div className="hero-proof-item">
              <Wine size={17} />
              <div>
                <strong>500 ml</strong>
                <span>Por garrafa</span>
              </div>
            </div>
            <div className="hero-proof-divider" aria-hidden="true" />
            <div className="hero-proof-item">
              <MapPin size={17} />
              <div>
                <strong>Piacatu-SP</strong>
                <span>Interior paulista</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-stage"
          style={{ y: photoY }}
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-arch-outline" aria-hidden="true" />
          <div className="hero-arch-glow" aria-hidden="true" />

          <motion.div
            className="hand-note hero-hand-note"
            animate={reduce ? undefined : { rotate: [-7, -4, -7] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>do jeito que o interior faz!</span>
            <svg viewBox="0 0 90 60" fill="none" aria-hidden="true">
              <path
                d="M10 8 C34 10 58 20 68 48 M56 42 L69 50 L75 36"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <motion.div className="hero-main-arch" style={{ x: archX }}>
            <div className="hero-arch-border">
              <div className="hero-arch-image-wrap">
                <img
                  src="/images/hero-trio.webp"
                  alt="Trio oficial de cachaças Celeiro Velho: cabreúva, Canelinha e jequitibá"
                  className="ken-burns-img"
                  fetchPriority="high"
                />
                <div className="hero-arch-gradient" />
                <div className="hero-arch-caption">
                  <span className="photo-chip">Foto oficial · 500 ml</span>
                  <p>O trio que não pode faltar</p>
                  <span className="arch-sub">Cabreúva · Canelinha · Jequitibá</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="hero-seal-float" style={{ x: sealX, y: sealY }}>
            <RotatingSeal variant="amber" />
          </motion.div>

          <motion.div
            className="hero-polaroid"
            style={{ x: polaroidX, y: polaroidY }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.04 }}
          >
            <div className="polaroid-tape" aria-hidden="true" />
            <img src="/images/campo-trio.webp" alt="Garrafas Celeiro Velho no campo" />
            <div className="polaroid-caption">
              <span>Direto do campo</span>
              <small>Piacatu, SP</small>
            </div>
          </motion.div>

          <motion.div
            className="hero-wood-card"
            animate={reduce ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="wood-card-icon">
              <Flame size={18} />
            </span>
            <div>
              <strong>Madeiras brasileiras</strong>
              <span>Cabreúva · Jequitibá · Umburana</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-bottom-bar container-wide">
        <a href="#sabores" className="scroll-cue">
          <span className="scroll-cue-track">
            <ArrowDown size={13} />
          </span>
          <span>Role para sentir o interior</span>
        </a>
        <a
          href={INSTAGRAM_DM}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-direct-link"
        >
          <span>@celeiro_velho</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

export function MarqueeRibbon() {
  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-band">
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div className="marquee-half" key={half}>
              {sequence.map((item, idx) => (
                <span className="marquee-item" key={`${half}-${idx}`}>
                  <span>{item}</span>
                  <span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
