import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { ProcessArt } from './Illustrations';
import { Reveal, SectionEyebrow } from './Ui';

const STEPS = [
  {
    num: '01',
    type: 'cane' as const,
    title: 'A cana é o começo',
    text: 'Tudo nasce da cana-de-açúcar. É ela que dá a base limpa e o perfume característico da cachaça feita no interior.',
    chip: 'Cana-de-açúcar',
  },
  {
    num: '02',
    type: 'craft' as const,
    title: 'Feita artesanalmente',
    text: 'A produção artesanal respeita o ritmo do processo e o cuidado de quem faz à mão, no Sítio Nossa Senhora do Rosário.',
    chip: 'Produção artesanal',
  },
  {
    num: '03',
    type: 'barrel' as const,
    title: 'Tempo & madeira',
    text: 'Nas versões envelhecidas, barris de cabreúva e jequitibá entram na conversa — e a umburana completa a família de perfis intensos.',
    chip: 'Barris brasileiros',
  },
  {
    num: '04',
    type: 'bottle' as const,
    title: 'Rótulo & origem',
    text: 'Envasada em garrafa de 500 ml com sítio, cidade, sabor e família estampados — pronta para dividir à mesa.',
    chip: 'Garrafa 500 ml',
  },
];

export function ProcessSection() {
  const reduce = useReducedMotion();

  return (
    <section id="processo" className="process-section section-pad" aria-labelledby="process-title">
      <div className="container-wide">
        <div className="process-heading-row">
          <Reveal>
            <SectionEyebrow>03 — Do canavial ao copo</SectionEyebrow>
            <h2 id="process-title" className="section-title text-ink">
              Artesanal não é enfeite de rótulo. <em>É jeito de fazer.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="process-heading-side">
            <p>
              Do canavial ao descanso na madeira, cada etapa deixa sua assinatura. O resultado é uma cachaça direta, sincera e com sotaque de Piacatu.
            </p>
          </Reveal>
        </div>

        <div className="process-timeline">
          <motion.div
            className="process-connect-line"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />
          <div className="process-cards-grid">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.1} className="process-card-wrap">
                <article className="process-card">
                  <div className="process-card-top">
                    <span className="process-num">{step.num}</span>
                    <span className="process-dot" aria-hidden="true" />
                  </div>
                  <div className="process-art-box">
                    <ProcessArt type={step.type} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="process-chip">{step.chip}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="label-truth-strip">
            <div className="label-truth-lead">
              <span className="truth-icon"><Search size={19} /></span>
              <div>
                <span>Sem mistério</span>
                <strong>O que se lê no rótulo oficial</strong>
              </div>
            </div>
            <div className="label-truth-items">
              <span>Sítio Nossa Senhora do Rosário</span>
              <i aria-hidden="true">✦</i>
              <span>Piacatu / SP</span>
              <i aria-hidden="true">✦</i>
              <span>Cachaça de Cana-de-açúcar</span>
              <i aria-hidden="true">✦</i>
              <span>500 ml</span>
            </div>
            <a href="#monte-seu-trio" className="truth-cta" aria-label="Ir para montar meu trio">
              <ArrowRight size={20} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
