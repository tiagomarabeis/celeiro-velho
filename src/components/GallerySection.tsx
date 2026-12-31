import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, INSTAGRAM_PROFILE } from '../data/content';
import { InstagramIcon, RotatingSeal } from './Illustrations';
import { Reveal, SectionEyebrow } from './Ui';

function GalleryPhotoCard({
  item,
  className = '',
  onClick,
  position,
}: {
  item: (typeof GALLERY_ITEMS)[number];
  className?: string;
  onClick: () => void;
  position?: string;
}) {
  return (
    <button
      type="button"
      className={`gallery-photo-card ${className}`}
      onClick={onClick}
      aria-label={`Ampliar foto: ${item.title}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        style={position ? { objectPosition: position } : undefined}
      />
      <span className="gallery-card-shade" />
      <span className="gallery-tag">{item.tag}</span>
      <span className="gallery-zoom-badge" aria-hidden="true">
        <Maximize2 size={16} />
      </span>
      <span className="gallery-caption-block">
        <strong>{item.title}</strong>
        <small>Ver foto completa</small>
      </span>
    </button>
  );
}

export function GallerySection({ onOpenImage }: { onOpenImage: (index: number) => void }) {
  const [trio, piacatu, canelinha, sabores, campo] = GALLERY_ITEMS;

  return (
    <section id="galeria" className="gallery-section section-pad" aria-labelledby="gallery-title">
      <div className="container-wide">
        <div className="gallery-heading-row">
          <Reveal>
            <SectionEyebrow>05 — Direto do Instagram</SectionEyebrow>
            <h2 id="gallery-title" className="section-title text-ink">
              Registro de verdade, <em>direto do sítio.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="gallery-heading-side">
            <p>
              As fotos publicadas pela própria marca: o trio alinhado, a Canelinha em destaque e o céu de neblina que só Piacatu tem.
            </p>
            <a
              href={INSTAGRAM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
            >
              <InstagramIcon size={18} />
              <span>@celeiro_velho</span>
              <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>

        <div className="gallery-editorial-grid">
          <div className="gallery-top-row">
            <Reveal className="gallery-trio-cell">
              <GalleryPhotoCard
                item={trio}
                onClick={() => onOpenImage(0)}
                className="gallery-trio-main"
              />
            </Reveal>

            <div className="gallery-top-right-col">
              <Reveal delay={0.08} className="gallery-piacatu-cell">
                <GalleryPhotoCard
                  item={piacatu}
                  onClick={() => onOpenImage(1)}
                  position="center 56%"
                  className="gallery-piacatu-main"
                />
              </Reveal>
              <div className="gallery-bottom-pair">
                <Reveal delay={0.14} className="gallery-pair-cell">
                  <GalleryPhotoCard
                    item={canelinha}
                    onClick={() => onOpenImage(2)}
                    position="center 62%"
                  />
                </Reveal>
                <Reveal delay={0.2} className="gallery-pair-cell">
                  <GalleryPhotoCard
                    item={sabores}
                    onClick={() => onOpenImage(3)}
                    position="center 72%"
                  />
                </Reveal>
              </div>
            </div>
          </div>

          <div className="gallery-bottom-row">
            <Reveal className="gallery-campo-cell">
              <GalleryPhotoCard item={campo} onClick={() => onOpenImage(4)} position="center 45%" />
            </Reveal>

            <Reveal delay={0.1} className="gallery-social-cell">
              <div className="gallery-social-card">
                <div className="social-card-watermark" aria-hidden="true">@</div>
                <div className="social-card-top">
                  <span className="social-handle-pill">
                    <InstagramIcon size={15} />
                    Instagram oficial
                  </span>
                  <RotatingSeal variant="light" className="social-card-seal" />
                </div>
                <div className="social-card-body">
                  <span className="social-hand-note">acompanhe os lotes fresquinhos</span>
                  <h3>@celeiro_velho</h3>
                  <p>
                    Bastidores da produção, novos rótulos e encomendas direto com quem faz. Siga e ative as notificações dos destaques.
                  </p>
                  <div className="highlight-chips" aria-label="Destaques do perfil no Instagram">
                    {['Trio', 'Umburana', 'Canelinha', 'Tradicional'].map((h) => (
                      <a
                        key={h}
                        href={INSTAGRAM_PROFILE}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {h}
                      </a>
                    ))}
                  </div>
                </div>
                <a
                  href={INSTAGRAM_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold social-follow-btn"
                >
                  <InstagramIcon size={18} />
                  <span>Acompanhar no Instagram</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
