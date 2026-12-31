import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { FLAVORS, INSTAGRAM_DM } from '../data/content';
import { BottleArt } from './BottleArt';
import { InstagramIcon } from './Illustrations';
import { Reveal, SectionEyebrow } from './Ui';

const PRESETS = [
  {
    id: 'destaques',
    label: 'Destaques do perfil',
    hint: 'Tradicional, Canelinha e Umburana',
    ids: ['tradicional', 'canelinha', 'umburana'],
  },
  {
    id: 'foto-oficial',
    label: 'O trio da foto oficial',
    hint: 'Cabreúva, Canelinha e Jequitibá',
    ids: ['cabreuva', 'canelinha', 'jequitiba'],
  },
  {
    id: 'madeiras',
    label: 'Rota das madeiras',
    hint: 'Cabreúva, Umburana e Jequitibá',
    ids: ['cabreuva', 'umburana', 'jequitiba'],
  },
];

function sameSet(a: string[], b: string[]) {
  return a.length === b.length && [...a].sort().join(',') === [...b].sort().join(',');
}

export function TrioBuilder({
  trioIds,
  onAdd,
  onRemoveAt,
  onSetPreset,
  onClear,
  onCheckout,
}: {
  trioIds: string[];
  onAdd: (flavorId: string) => void;
  onRemoveAt: (index: number) => void;
  onSetPreset: (ids: string[]) => void;
  onClear: () => void;
  onCheckout: () => void;
}) {
  const reduce = useReducedMotion();
  const remaining = 3 - trioIds.length;

  return (
    <section
      id="monte-seu-trio"
      className="trio-section section-pad"
      aria-labelledby="trio-title"
    >
      <div className="trio-bg-decor" aria-hidden="true" />
      <div className="container-wide">
        <div className="trio-heading-row">
          <Reveal>
            <SectionEyebrow tone="light">04 — Feito do seu jeito</SectionEyebrow>
            <h2 id="trio-title" className="section-title text-cream">
              Monte o seu trio. <em>O sabor é com você.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="trio-heading-side">
            <p>
              Misture clássicas, aromáticas e envelhecidas em três garrafas de 500 ml. A gente prepara a mensagem e você envia direto para o Instagram do Celeiro Velho.
            </p>
          </Reveal>
        </div>

        <div className="trio-builder-shell">
          <Reveal className="trio-picker-panel">
            <div className="picker-head">
              <div>
                <span className="picker-kicker">Passo 1</span>
                <h3>Escolha suas 3 garrafas</h3>
              </div>
              <span className={`trio-counter-pill ${trioIds.length === 3 ? 'complete' : ''}`}>
                {trioIds.length === 3 && <Check size={14} />}
                {trioIds.length}/3
              </span>
            </div>

            <div className="trio-progress-segments" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className={i < trioIds.length ? 'filled' : ''} />
              ))}
            </div>

            <div className="trio-flavor-list">
              {FLAVORS.map((flavor) => {
                const count = trioIds.filter((id) => id === flavor.id).length;
                const lastIndex = trioIds.lastIndexOf(flavor.id);
                return (
                  <div key={flavor.id} className={`trio-pick-row ${count > 0 ? 'selected' : ''}`}>
                    <div className="pick-bottle-mini" aria-hidden="true">
                      <span
                        className="mini-bottle-body"
                        style={{
                          background: `linear-gradient(180deg, ${flavor.liquidLight} 0%, ${flavor.liquid} 55%, ${flavor.liquidDeep} 100%)`,
                        }}
                      >
                        <i />
                      </span>
                    </div>
                    <div className="pick-info">
                      <strong>{flavor.name}</strong>
                      <span>{flavor.notes.slice(0, 2).join(' · ')}</span>
                    </div>
                    <div className="pick-controls">
                      {count === 0 ? (
                        <button
                          type="button"
                          className="add-flavor-btn"
                          onClick={() => onAdd(flavor.id)}
                          aria-label={`Adicionar ${flavor.name} ao trio`}
                        >
                          <Plus size={15} />
                          <span>Adicionar</span>
                        </button>
                      ) : (
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => onRemoveAt(lastIndex)}
                            aria-label={`Remover uma garrafa ${flavor.name}`}
                          >
                            <Minus size={14} />
                          </button>
                          <span aria-live="polite">{count}</span>
                          <button
                            type="button"
                            onClick={() => onAdd(flavor.id)}
                            aria-label={`Adicionar mais uma garrafa ${flavor.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="preset-divider">
              <span>Ou comece com uma sugestão</span>
            </div>
            <div className="preset-buttons">
              {PRESETS.map((preset) => {
                const active = sameSet(trioIds, preset.ids);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-btn ${active ? 'active' : ''}`}
                    onClick={() => onSetPreset(preset.ids)}
                    title={preset.hint}
                  >
                    {active ? <Check size={14} /> : <Sparkles size={14} />}
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="trio-crate-panel">
            <div className="crate-panel-head">
              <div>
                <span className="picker-kicker light">Passo 2</span>
                <h3>Sua caixa Celeiro</h3>
              </div>
              {trioIds.length > 0 && (
                <button type="button" className="clear-trio-btn" onClick={onClear}>
                  <RotateCcw size={14} />
                  <span>Limpar</span>
                </button>
              )}
            </div>

            <div className="wooden-crate">
              <div className="crate-back-plank" aria-hidden="true">
                <span>CELEIRO VELHO</span>
              </div>

              <div className="crate-slots">
                {[0, 1, 2].map((slot) => {
                  const id = trioIds[slot];
                  const flavor = id ? FLAVORS.find((f) => f.id === id) : undefined;
                  const rotations = [-4, 0, 4];

                  return (
                    <div className="crate-slot" key={slot}>
                      <AnimatePresence mode="wait" initial={false}>
                        {flavor ? (
                          <motion.div
                            key={`${slot}-${flavor.id}`}
                            className="crate-bottle-item"
                            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.8, rotate: -14 }}
                            animate={{ opacity: 1, y: 0, scale: 1, rotate: rotations[slot] }}
                            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 45, scale: 0.85 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                          >
                            <button
                              type="button"
                              className="crate-remove-btn"
                              onClick={() => onRemoveAt(slot)}
                              aria-label={`Remover ${flavor.name} da posição ${slot + 1}`}
                              title={`Remover ${flavor.name}`}
                            >
                              <Minus size={12} strokeWidth={3} />
                            </button>
                            <BottleArt
                              name={flavor.name}
                              labelPrefix1={flavor.labelPrefix1}
                              labelPrefix2={flavor.labelPrefix2}
                              liquidLight={flavor.liquidLight}
                              liquid={flavor.liquid}
                              liquidDeep={flavor.liquidDeep}
                              className="crate-bottle-svg"
                            />
                            <span className="crate-bottle-name">{flavor.name}</span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`empty-${slot}`}
                            className="crate-empty-slot"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <span className="empty-bottle-outline" aria-hidden="true">
                              <i />
                            </span>
                            <span className="empty-slot-label">Escolha {slot + 1}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="crate-front-plank" aria-hidden="true">
                <span className="crate-brand-stamp">CELEIRO VELHO · PIACATU-SP</span>
              </div>
            </div>

            <div className="crate-status-row" aria-live="polite">
              {trioIds.length === 3 ? (
                <span className="status-complete">
                  <Check size={15} /> Trio completo · 3 × 500 ml (1,5 L no total)
                </span>
              ) : (
                <span>
                  {trioIds.length === 0
                    ? 'Sua caixa está esperando a primeira garrafa.'
                    : `Falta ${remaining} ${remaining === 1 ? 'garrafa' : 'garrafas'} para fechar seu trio.`}
                </span>
              )}
            </div>

            <button
              type="button"
              className="btn btn-gold btn-lg btn-block crate-checkout-btn"
              onClick={onCheckout}
              disabled={trioIds.length !== 3}
            >
              <InstagramIcon size={20} />
              <span>
                {trioIds.length === 3
                  ? 'Enviar meu trio no Instagram'
                  : `Escolha mais ${remaining} ${remaining === 1 ? 'garrafa' : 'garrafas'}`}
              </span>
              {trioIds.length === 3 && <ArrowUpRight size={18} />}
            </button>

            <div className="crate-under-links">
              <a href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
                Ou chame direto no direct, sem montar trio <ArrowUpRight size={13} />
              </a>
            </div>

            <p className="crate-disclaimer">
              Nenhum pagamento é feito no site. Você combina valores, disponibilidade, retirada e entrega diretamente com a marca.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
