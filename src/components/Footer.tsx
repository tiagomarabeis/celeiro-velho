import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { FLAVORS, INSTAGRAM_DM, INSTAGRAM_PROFILE } from '../data/content';
import { InstagramIcon, RotatingSeal } from './Illustrations';
import { Magnetic, Reveal } from './Ui';

export function Footer({ onSelectFlavor }: { onSelectFlavor: (id: string) => void }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="final-cta-wrap">
        <div className="container-wide">
          <div className="final-cta-card">
            <div className="final-cta-ghost" aria-hidden="true">BRINDE</div>
            <div className="final-cta-glow" aria-hidden="true" />

            <Reveal className="final-cta-copy">
              <span className="final-cta-kicker">
                <MapPin size={14} /> Piacatu · Interior de São Paulo
              </span>
              <h2>
                Bateu a vontade de um gole <em>de interior?</em>
              </h2>
              <p>
                Chama no direct da @celeiro_velho. Conta qual sabor te deu água na boca — ou manda o trio que você montou aqui.
              </p>
              <div className="final-cta-buttons">
                <Magnetic>
                  <a
                    href={INSTAGRAM_DM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-lg"
                  >
                    <InstagramIcon size={19} />
                    <span>Chamar no Instagram</span>
                    <ArrowUpRight size={17} />
                  </a>
                </Magnetic>
                <a href="#monte-seu-trio" className="btn btn-outline-cream btn-lg">
                  <span>Montar meu trio</span>
                  <ArrowRight size={17} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="final-cta-side">
              <RotatingSeal variant="amber" className="final-seal" />
              <div className="final-flavor-pills">
                {FLAVORS.map((f) => (
                  <a
                    key={f.id}
                    href="#sabores"
                    className="final-flavor-pill"
                    onClick={() => onSelectFlavor(f.id)}
                  >
                    <i style={{ background: f.liquid }} />
                    {f.name}
                  </a>
                ))}
              </div>
              <p className="final-age-note">Produto destinado exclusivamente a maiores de 18 anos.</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="container-wide footer-main">
        <div className="footer-brand-col">
          <a href="#inicio" className="footer-brand">
            <img src="/images/logo-cream.png" alt="" className="footer-logo-img" />
            <div>
              <strong>Celeiro Velho</strong>
              <span>Cachaça artesanal</span>
            </div>
          </a>
          <p className="footer-brand-text">
            Produção artesanal no Sítio Nossa Senhora do Rosário, em Piacatu-SP. Sabor autêntico do interior, em garrafas de 500 ml.
          </p>
          <a href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" className="footer-social-link">
            <InstagramIcon size={18} />
            <span>@celeiro_velho</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="footer-col">
          <h3>Navegue</h3>
          <ul>
            <li><a href="#sabores">Sabores</a></li>
            <li><a href="#origem">Nossa terra</a></li>
            <li><a href="#processo">Processo</a></li>
            <li><a href="#monte-seu-trio">Monte seu trio</a></li>
            <li><a href="#galeria">Galeria</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Sabores</h3>
          <ul>
            {FLAVORS.map((f) => (
              <li key={f.id}>
                <a href="#sabores" onClick={() => onSelectFlavor(f.id)}>
                  {f.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-origin-col">
          <h3>Origem</h3>
          <p>Sítio Nossa Senhora do Rosário</p>
          <p>Piacatu — São Paulo · Brasil</p>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-order-mini"
          >
            Fazer pedido <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="container-wide responsible-bar">
        <div className="age-badge" aria-label="Proibido para menores de 18 anos">18</div>
        <p>
          <strong>Venda proibida para menores de 18 anos.</strong> Beba com moderação. Não dirija após consumir bebida alcoólica.
        </p>
      </div>

      <div className="container-wide footer-bottom">
        <span>© {year} Cachaça Celeiro Velho. Todos os direitos reservados.</span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
