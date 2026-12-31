import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Sparkles,
  X,
} from 'lucide-react';
import { FLAVORS, INSTAGRAM_DM } from '../data/content';
import { InstagramIcon } from './Illustrations';

export type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  tag?: string;
  postUrl: string;
};

function useModalBehavior(open: boolean, onClose: () => void, onKeyExtra?: (e: KeyboardEvent) => void) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const onKeyExtraRef = useRef(onKeyExtra);
  onCloseRef.current = onClose;
  onKeyExtraRef.current = onKeyExtra;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      onKeyExtraRef.current?.(e);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus?.();
    };
  }, [open]);

  return { dialogRef, closeRef };
}

export function LightboxModal({
  items,
  index,
  onClose,
  onChange,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
}) {
  const reduce = useReducedMotion();
  const open = index !== null && items[index] !== undefined;
  const current = open ? items[index] : null;

  const handleKeyExtra = useMemo(
    () => (e: KeyboardEvent) => {
      if (index === null || !items.length) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChange((index + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChange((index - 1 + items.length) % items.length);
      }
    },
    [index, items.length, onChange],
  );

  const { dialogRef, closeRef } = useModalBehavior(open, onClose, handleKeyExtra);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && current && index !== null && (
        <motion.div
          className="modal-backdrop lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Fechar galeria"
            >
              <X size={20} />
            </button>

            <div className="lightbox-media">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={() => onChange((index - 1 + items.length) % items.length)}
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={() => onChange((index + 1) % items.length)}
                    aria-label="Próxima foto"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-info">
              <div className="lightbox-meta-row">
                {current.tag && <span className="tag-pill tag-pill-amber">{current.tag}</span>}
                <span className="lightbox-counter">
                  {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <h3>{current.title}</h3>
              <p>{current.caption}</p>

              <div className="lightbox-actions">
                <a
                  href={current.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-block"
                >
                  <InstagramIcon size={18} />
                  <span>Ver no Instagram</span>
                  <ArrowUpRight size={16} />
                </a>
                <p className="lightbox-hint">Use as setas do teclado para navegar · Esc para fechar</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea fallback.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function OrderModal({
  open,
  trioIds,
  onClose,
}: {
  open: boolean;
  trioIds: string[];
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (open) {
      setCopied(false);
      setFailed(false);
    }
  }, [open]);

  const grouped = useMemo(() => {
    return FLAVORS.map((f) => ({
      flavor: f,
      count: trioIds.filter((id) => id === f.id).length,
    })).filter((item) => item.count > 0);
  }, [trioIds]);

  const message = useMemo(() => {
    const lines = grouped.map(
      ({ flavor, count }) => `• ${count}× ${flavor.name} (500 ml)`,
    );
    return [
      'Olá, Celeiro Velho! 🥃',
      'Vim pelo site e quero montar meu trio:',
      '',
      ...lines,
      '',
      'Podem me passar valores e disponibilidade desse lote? Obrigado(a)!',
    ].join('\n');
  }, [grouped]);

  const { dialogRef, closeRef } = useModalBehavior(open, onClose);

  async function handleCopyOnly() {
    const ok = await copyText(message);
    setCopied(ok);
    setFailed(!ok);
  }

  async function handleCopyAndOpen() {
    // Open synchronously inside the user gesture to avoid popup blockers.
    window.open(INSTAGRAM_DM, '_blank', 'noopener,noreferrer');
    const ok = await copyText(message);
    setCopied(ok);
    setFailed(!ok);
  }

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="order-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-dialog-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal-close-btn dark-close"
              onClick={onClose}
              aria-label="Fechar pedido"
            >
              <X size={20} />
            </button>

            <div className="order-dialog-eyebrow">
              <Sparkles size={15} />
              <span>Seu trio está pronto</span>
            </div>
            <h3 id="order-dialog-title">Só falta mandar a mensagem</h3>
            <p className="order-dialog-lead">
              Como a produção é artesanal e os lotes variam, o pedido é fechado direto com a equipe no Instagram — sem intermediário.
            </p>

            <div className="order-bottles-summary">
              {trioIds.map((id, i) => {
                const f = FLAVORS.find((fl) => fl.id === id);
                if (!f) return null;
                return (
                  <motion.div
                    key={`${id}-${i}`}
                    className="order-summary-chip"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i }}
                  >
                    <span className="liquid-dot" style={{ background: f.liquid }} />
                    <span>{f.name}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className="order-message-box">
              <div className="order-message-head">
                <span>Mensagem para o direct</span>
                {copied && (
                  <span className="copied-badge">
                    <Check size={13} /> Copiada
                  </span>
                )}
              </div>
              <pre tabIndex={0}>{message}</pre>
            </div>

            {copied && (
              <div className="copy-feedback success" role="status">
                <Check size={17} />
                <span>
                  Mensagem copiada! Se o Instagram abriu, basta <strong>colar (Ctrl+V)</strong> na conversa.
                </span>
              </div>
            )}
            {failed && (
              <div className="copy-feedback warn" role="status">
                <span>
                  Não conseguimos copiar sozinhos. Selecione o texto acima, copie e abra o direct abaixo.
                </span>
              </div>
            )}

            <div className="order-dialog-actions">
              <button type="button" className="btn btn-gold btn-block" onClick={handleCopyAndOpen}>
                <InstagramIcon size={19} />
                <span>Copiar mensagem e abrir Instagram</span>
                <ArrowUpRight size={17} />
              </button>
              <div className="order-secondary-row">
                <button type="button" className="btn btn-outline-dark" onClick={handleCopyOnly}>
                  <Copy size={16} />
                  <span>{copied ? 'Copiar novamente' : 'Copiar apenas mensagem'}</span>
                </button>
                <a
                  href={INSTAGRAM_DM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark"
                >
                  <span>Abrir direct manualmente</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
