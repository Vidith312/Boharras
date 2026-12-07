import { useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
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
    `Hello Dr.Bohrras / Boharras Inc. (Hygynkart),\nPlease share a formal wholesale quotation for the following surgical disposables:\n\n${formattedOrderList}\n\nEstimated Subtotal: ₹${Math.round(
      subtotal
    ).toLocaleString('en-IN')} (+5% GST)`
  )}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end bg-[#0B2A54]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Wholesale Quote Bag"
      onClick={onClose}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] h-full bg-white text-[#0B2A54] shadow-[-8px_0_32px_rgba(11,42,84,0.16)] flex flex-col justify-between p-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-[#D8E3EE]">
          <div>
            <p className="text-[11px] font-semibold text-[#457A16] mb-1">
              Dr.Bohrras · Trade Desk
            </p>
            <h2 className="font-display text-[22px] font-bold leading-none text-[#0B2A54]">
              Quote Bag{' '}
              <span className="text-[14px] font-semibold text-[#536882] tabular-nums">
                ({items.length})
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote bag"
            className="w-9 h-9 rounded-lg border border-[#D8E3EE] flex items-center justify-center text-[#13417C] hover:bg-[#EDF3F8] transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto py-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-9 h-9 text-[#74B42F] mb-3" strokeWidth={1.6} />
              <p className="font-display text-[18px] font-bold text-[#0B2A54]">
                Your quote bag is empty.
              </p>
              <p className="mt-2 text-[13px] text-[#536882] max-w-[28ch]">
                Add surgical gowns, nitrile gloves, N95 masks, or a custom 4-layer OT kit.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[42px] px-6 bg-[#13417C] text-white text-[13px] font-semibold rounded-lg hover:bg-[#1A5299] transition-colors"
              >
                Explore Surgical Line
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6EEF5]">
              {items.map((item) => (
                <li key={item.key} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-[14.5px] font-bold text-[#0B2A54] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11.5px] text-[#536882] mt-1 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.key)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1 text-[#8698AE] hover:text-[#13417C] transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-md overflow-hidden border border-[#D8E3EE]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#13417C] hover:bg-[#EDF3F8]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-[12px] font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#13417C] hover:bg-[#EDF3F8]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-[14px] font-bold text-[#13417C] tabular-nums block">
                        ₹{Math.round(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                      <span className="text-[11px] text-[#536882]">
                        ₹{item.unitPrice} / {item.unitLabel}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="pt-5 border-t border-[#D8E3EE] space-y-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#536882]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0B2A54] tabular-nums">
                  ₹{Math.round(subtotal).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#536882]">
                <span>Indicative GST (5%)</span>
                <span className="tabular-nums">
                  ₹{Math.round(gstEstimate).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6EEF5] text-[15px]">
                <span className="font-semibold text-[#0B2A54]">Estimated Total</span>
                <strong className="font-display text-[20px] text-[#13417C] tabular-nums">
                  ₹{Math.round(grandTotal).toLocaleString('en-IN')}
                </strong>
              </div>
            </div>

            <p className="text-[11.5px] leading-[1.6] text-[#536882]">
              Institutional bulk pricing, GST billing, and Chennai dispatch timing are
              confirmed directly on WhatsApp.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full min-h-[46px] px-5 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#A4DB5D]" />
                <span>Order on WhatsApp ↗</span>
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
                }}
                className="w-full min-h-[42px] px-5 border border-[#13417C] text-[#13417C] hover:bg-[#EDF3F8] rounded-lg text-[12.5px] font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <FileText className="w-3.5 h-3.5 text-[#457A16]" />
                <span>Attach List to Inquiry Form</span>
              </button>
            </div>
          </div>
        )}
      </motion.aside>
    </div>
  );
}
