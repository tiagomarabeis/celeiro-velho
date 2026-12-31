import { type CSSProperties, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GlassWater,
  Maximize2,
  Plus,
  Sparkles,
} from 'lucide-react';
import { FLAVORS, type Flavor } from '../data/content';
import { BottleArt } from './BottleArt';
import { BarrelLineArt, CaneLineArt, InstagramIcon } from './Illustrations';
import { Reveal, SectionEyebrow } from './Ui';

export function FlavorExplorer({
  trioIds,
  selectedId,
  onSelectFlavor,
  onAddToTrio,
  onOpenRealPhoto,
}: {
  trioIds: string[];
  selectedId: string;
  onSelectFlavor: (id: string) => void;
  onAddToTrio: (flavorId: string) => void;
  onOpenRealPhoto: (flavor: Flavor) => void;
}) {
  const reduce = useReducedMotion();
  const flavor = FLAVORS.find((f) => f.id === selectedId) ?? FLAVORS[0];
  const activeIndex = FLAVORS.findIndex((f) => f.id === flavor.id);
  const inTrioCount = trioIds.filter((id) => id === flavor.id).length;
  const trioFull = trioIds.length >= 3;

  function handleTabKey(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % FLAVORS.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + FLAVORS.length) % FLAVORS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = FLAVORS.length - 1;
    onSelectFlavor(FLAVORS[next].id);
    const tabs = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[next]?.focus();
  }

  return (
    <section id="sabores" className="flavors-section section-pad" aria-labelledby="flavors-title">
      <div className="container-wide">
        <div className="flavors-heading-row">
          <Reveal>
            <SectionEyebrow>01 — O celeiro de sabores</SectionEyebrow>
            <h2 id="flavors-title" className="section-title text-ink">
              Da cana pura às madeiras. <em>Qual é a sua favorita?</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="flavors-heading-side">
            <p>
              Da Tradicional às envelhecidas em madeiras brasileiras: explore os perfis que saem do Sítio Nossa Senhora do Rosário e descubra o seu momento.
            </p>
            <div className="flavor-legend">
              <span><i className="legend-dot dot-clear" /> Clássicas</span>
              <span><i className="legend-dot dot-amber" /> Envelhecidas & aromáticas</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="flavor-tabs" role="tablist" aria-label="Escolha um sabor do Celeiro Velho">
            {FLAVORS.map((item, idx) => {
              const active = item.id === flavor.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`flavor-tab-${item.id}`}
                  aria-selected={active}
                  aria-controls="flavor-panel"
                  tabIndex={active ? 0 : -1}
                  className={`flavor-tab ${active ? 'active' : ''}`}
                  onClick={() => onSelectFlavor(item.id)}
                  onKeyDown={(e) => handleTabKey(e, idx)}
                >
                  {active && (
                    <motion.span
                      layoutId="flavor-active-bg"
                      className="flavor-tab-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="flavor-tab-content">
                    <i className="tab-liquid-dot" style={{ background: item.liquid }} />
                    <span>{item.name}</span>
                    {trioIds.includes(item.id) && (
                      <span className="tab-in-trio" title="Presente no seu trio">
                        <Check size={11} strokeWidth={3} />
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          id="flavor-panel"
          role="tabpanel"
          aria-labelledby={`flavor-tab-${flavor.id}`}
          className="flavor-showcase"
          style={{ '--flavor-accent': flavor.accent, '--flavor-glow': flavor.liquid } as CSSProperties}
        >
          <div className="flavor-stage">
            <div className="flavor-stage-rings" aria-hidden="true">
              <span className="ring ring-one" />
              <span className="ring ring-two" />
            </div>

            {flavor.woodAged ? (
              <BarrelLineArt className="flavor-bg-art barrel-bg-art" />
            ) : (
              <CaneLineArt className="flavor-bg-art cane-bg-art" />
            )}

            <div className="ghost-word-wrap" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.span
                  key={flavor.ghostWord}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }}
                  transition={{ duration: 0.45 }}
                >
                  {flavor.ghostWord}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flavor-stage-top">
              <AnimatePresence mode="wait">
                <motion.span
                  key={flavor.tag}
                  className="flavor-stage-badge"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25 }}
                >
                  <Sparkles size={13} />
                  {flavor.tag}
                </motion.span>
              </AnimatePresence>
              <span className="flavor-volume-stamp">500 ml</span>
            </div>

            <div className="flavor-bottle-zone">
              <motion.div
                className="bottle-floor-glow"
                animate={{ backgroundColor: flavor.liquid }}
                transition={{ duration: 0.5 }}
                aria-hidden="true"
              />
              <div className="bottle-idle-float">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={flavor.id}
                    className="flavor-bottle-motion"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, rotate: -7, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -50, rotate: 6, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 23, mass: 0.9 }}
                  >
                    <BottleArt
                      name={flavor.name}
                      labelPrefix1={flavor.labelPrefix1}
                      labelPrefix2={flavor.labelPrefix2}
                      liquidLight={flavor.liquidLight}
                      liquid={flavor.liquid}
                      liquidDeep={flavor.liquidDeep}
                      className="flavor-bottle-svg"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <button
              type="button"
              className="flavor-real-thumb"
              onClick={() => onOpenRealPhoto(flavor)}
              aria-label={`Ampliar foto oficial relacionada a ${flavor.name}`}
            >
              <span className="real-thumb-img">
                <img src={flavor.realPhoto} alt="" loading="lazy" />
                <span className="real-thumb-overlay">
                  <Maximize2 size={15} />
                </span>
              </span>
              <span className="real-thumb-label">
                <strong>Foto oficial</strong>
                <small>Toque para ampliar</small>
              </span>
            </button>

            <span className="stage-illustration-note">Ilustração inspirada no rótulo oficial</span>
          </div>

          <div className="flavor-details">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={flavor.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flavor-index-row">
                  <span className="flavor-index">
                    {String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(FLAVORS.length).padStart(2, '0')}
                  </span>
                  <span className="flavor-brand-signature">Celeiro Velho · Piacatu</span>
                </div>

                <h3 className="flavor-title">{flavor.name}</h3>

                {flavor.quote && (
                  <blockquote className="flavor-quote">
                    “{flavor.quote}”
                    <cite>— legenda oficial da marca</cite>
                  </blockquote>
                )}

                <p className="flavor-description">{flavor.description}</p>

                <div className="flavor-notes-block">
                  <span className="flavor-small-label">Perfil sensorial</span>
                  <div className="flavor-notes">
                    {flavor.notes.map((note) => (
                      <span key={note} className="note-chip">
                        <i style={{ background: flavor.accent }} />
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flavor-moment-box">
                  <span className="moment-icon">
                    <GlassWater size={20} />
                  </span>
                  <div>
                    <strong>Momento ideal</strong>
                    <p>{flavor.moment}</p>
                  </div>
                </div>

                <div className="flavor-actions">
                  <button
                    type="button"
                    className={`btn btn-gold btn-lg flavor-add-btn ${trioFull ? 'is-full' : ''}`}
                    onClick={() => onAddToTrio(flavor.id)}
                  >
                    {trioFull ? (
                      <>
                        <span>Trio completo — revisar</span>
                        <ArrowRight size={18} />
                      </>
                    ) : (
                      <>
                        <Plus size={19} />
                        <span>Colocar no meu trio</span>
                        {inTrioCount > 0 && <span className="btn-count-pill">{inTrioCount}</span>}
                      </>
                    )}
                  </button>
                  <a
                    href={flavor.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-cream"
                  >
                    <InstagramIcon size={18} />
                    <span>Ver no Instagram</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="flavor-footnote-row">
          <p>
            Descrições sensoriais para orientar sua escolha. Lotes, disponibilidade e teor alcoólico de cada rótulo são confirmados diretamente com a marca.
          </p>
          <a href="#monte-seu-trio" className="inline-arrow-link">
            <span>Quer provar mais de um? Monte seu trio</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
