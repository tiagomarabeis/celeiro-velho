import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, INSTAGRAM_DM } from '../data/content';
import { Reveal, SectionEyebrow } from './Ui';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="faq-section section-pad" aria-labelledby="faq-title">
      <div className="container-wide faq-layout">
        <Reveal className="faq-intro">
          <SectionEyebrow>Dúvidas rápidas</SectionEyebrow>
          <h2 id="faq-title" className="section-title text-ink">
            Antes de brindar, <em>vale saber.</em>
          </h2>
          <p>
            Ainda ficou alguma pergunta sobre lote, sabor ou entrega? Fale direto com a equipe — é o jeito mais rápido de acertar.
          </p>
          <a href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer" className="inline-arrow-link">
            <span>Fazer uma pergunta no Instagram</span>
            <ArrowUpRight size={16} />
          </a>
        </Reveal>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 0.06}>
                <div className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span>
                        <i className="faq-num">0{index + 1}</i>
                        {item.question}
                      </span>
                      <span className="faq-chevron" aria-hidden="true">
                        <ChevronDown size={20} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        className="faq-answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="faq-answer">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
