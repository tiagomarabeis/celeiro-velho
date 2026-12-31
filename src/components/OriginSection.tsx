import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Leaf, MapPin, Sparkles } from 'lucide-react';
import { LINKS } from '../data/content';
import { RotatingSeal } from './Illustrations';
import { Reveal, SectionEyebrow } from './Ui';

export function OriginSection() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-9%', '9%']);

  return (
    <section id="origem" className="origin-section section-pad" aria-labelledby="origin-title">
      <div className="origin-bg-glow" aria-hidden="true" />
      <div className="container-wide">
        <motion.div
          ref={bannerRef}
          className="origin-photo-banner"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src="/images/piacatu-neblina.webp"
            alt="Neblina sobre o campo em Piacatu, registrada pelo Celeiro Velho"
            style={{ y: imageY }}
            className="origin-parallax-img"
            loading="lazy"
          />
          <div className="origin-banner-shade" />

          <div className="origin-banner-top">
            <span className="origin-glass-chip">
              <MapPin size={14} />
              Piacatu — São Paulo
            </span>
            <span className="origin-glass-chip subtle">Foto real · Instagram</span>
          </div>

          <div className="origin-banner-content">
            <blockquote className="origin-quote">
              “Piacatu amanheceu daquele jeito… neblina, campo e um clima perfeito para apreciar uma boa cachaça.”
            </blockquote>
            <div className="origin-quote-meta">
              <img src="/images/logo-cream.png" alt="" className="origin-mini-logo" />
              <span>@celeiro_velho</span>
              <span className="meta-dot">•</span>
              <a href={LINKS.piacatu} target="_blank" rel="noopener noreferrer">
                Ver publicação original <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="origin-story-grid">
          <Reveal>
            <SectionEyebrow tone="light">02 — Nossa terra</SectionEyebrow>
            <h2 id="origin-title" className="section-title text-cream">
              Da neblina do campo <em>à garrafa</em> na sua mesa.
            </h2>
            <div className="origin-seal-inline">
              <RotatingSeal variant="dark" />
              <div>
                <strong>Raiz que se mostra no rótulo</strong>
                <span>Sítio, cidade e assinatura da família impressos na garrafa.</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="origin-story-copy">
            <p className="origin-lead">
              Tem cachaça que esconde a origem. A nossa estampa no peito: <strong>Sítio Nossa Senhora do Rosário, Piacatu/SP</strong>, logo abaixo do nome Celeiro Velho.
            </p>
            <p>
              É no interior paulista, entre canaviais e manhãs de neblina, que a produção artesanal acontece. Nada de discurso distante: a própria marca resume o que faz — <em>“Produção artesanal. Sabor autêntico do interior.”</em>
            </p>
            <p>
              São garrafas de 500 ml pensadas para chegar perto: na mesa de casa, na roda de conversa e naquela viagem que termina com um gole de saudade do campo.
            </p>
          </Reveal>
        </div>

        <div className="origin-facts-grid">
          <Reveal delay={0} className="origin-fact-card">
            <span className="fact-icon"><MapPin size={22} /></span>
            <span className="fact-kicker">Origem declarada</span>
            <h3>Sítio Nossa Senhora do Rosário</h3>
            <p>O nome do sítio e a cidade de Piacatu/SP fazem parte do rótulo oficial.</p>
          </Reveal>

          <Reveal delay={0.1} className="origin-fact-card">
            <span className="fact-icon"><Leaf size={22} /></span>
            <span className="fact-kicker">Matéria-prima</span>
            <h3>Cana-de-açúcar</h3>
            <p>Cachaça de cana-de-açúcar, como está escrito na garrafa: sabor franco e brasileiro.</p>
          </Reveal>

          <Reveal delay={0.2} className="origin-fact-card">
            <span className="fact-icon"><Sparkles size={22} /></span>
            <span className="fact-kicker">Feito à mão</span>
            <h3>Produção de família</h3>
            <p>O rótulo carrega a assinatura da família produtora e o selo “Produzido artesanalmente”.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
