import { useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export interface QuoteCartItem {
  key: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  unitLabel: string;
  quantity: number;
}

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteCartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, nextQty: number) => void;
  onRemove: (key: string) => void;
  onAttachToForm: (formattedText: string) => void;
}

const EASE_POV: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function QuoteDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onAttachToForm,
}: QuoteDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const gstEstimate = subtotal * 0.05;
  const grandTotal = subtotal + gstEstimate;

  const formattedOrderList = items
    .map(
      (it, idx) =>
        `${idx + 1}. ${it.title} (${it.subtitle}) — Qty: ${it.quantity} × ₹${it.unitPrice} = ₹${Math.round(
          it.unitPrice * it.quantity
        ).toLocaleString('en-IN')}`
    )
    .join('\n');

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Boharras Inc. (Hygynkart),\nPlease share a formal wholesale quotation for the following surgical disposables:\n\n${formattedOrderList}\n\nEstimated Subtotal: ₹${Math.round(
      subtotal
    ).toLocaleString('en-IN')} (+5% GST)`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-[#07090C]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale Quote List"
      onClick={onClose}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.42, ease: EASE_POV }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] h-full bg-[#0A0D11] border-l border-white/[0.12] flex flex-col justify-between text-white"
      >
        {/* Top Bar */}
        <div className="px-6 py-5 border-b border-white/[0.10] flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e27b47]">
              Boharras Inc. · Trade Desk
            </p>
            <h2 className="text-[19px] font-light text-white mt-0.5">
              Your Quote List ({items.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote list"
            className="w-10 h-10 flex items-center justify-center border border-white/[0.14] text-white/70 hover:text-white hover:border-white transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-[16px] font-light text-white/85">
                Your wholesale quote list is empty.
              </p>
              <p className="mt-2 text-[13px] text-white/50 max-w-[30ch]">
                Add surgical gowns, nitrile gloves, N95 masks, or a custom 4-layer OT kit to
                build an institutional quote.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] border-b border-[#e27b47] pb-1"
              >
                Browse Surgical Line
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-white leading-snug">
                        {item.title}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-white/50 mt-1 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      aria-label={`Remove ${item.title}`}
                      className="text-white/40 hover:text-[#e27b47] transition-colors p-1 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-white/[0.14]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-white/75 hover:bg-white/[0.06]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-mono text-[12px] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-white/75 hover:bg-white/[0.06]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-[13.5px] text-white tabular-nums block">
                        ₹{Math.round(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/40">
                        ₹{item.unitPrice} / {item.unitLabel}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & Actions */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/[0.10] bg-[#07090C] space-y-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-white/65">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
                  Estimated Subtotal
                </span>
                <span className="font-mono tabular-nums text-white">
                  ₹{Math.round(subtotal).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-white/55">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
                  Indicative GST (5%)
                </span>
                <span className="font-mono tabular-nums">
                  ₹{Math.round(gstEstimate).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/[0.08]">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                  Estimated Total
                </span>
                <span className="font-mono text-[18px] text-[#e27b47] tabular-nums font-medium">
                  ₹{Math.round(grandTotal).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="pov-chamfer-sm w-full py-3.5 px-5 bg-[#d2551e] hover:bg-[#e27b47] text-white font-mono text-[11px] uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                <span>Send Order List on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onAttachToForm(
                    `Requested Quote Items:\n${formattedOrderList}\n\nEstimated Total (incl. 5% GST): ₹${Math.round(
                      grandTotal
                    ).toLocaleString('en-IN')}`
                  );
                  onClose();
                  document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 px-5 border border-white/[0.18] text-white/85 hover:border-white hover:text-white font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2"
              >
                <FileText className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>Attach to Formal Quote Form</span>
              </button>
            </div>
          </div>
        )}
      </motion.aside>
    </div>
  );
}
