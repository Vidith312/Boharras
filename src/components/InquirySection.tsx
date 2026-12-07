import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

interface InquirySectionProps {
  attachedQuoteSummary: string;
  onClearAttachedQuote: () => void;
}

const SPECIALTIES = [
  'General & Laparoscopic Surgery',
  'Orthopedics & Trauma',
  'Dental & Maxillofacial Surgery',
  'Obstetrics & Gynecology',
  'Ophthalmology / ENT',
  'Multi-Specialty Hospital Procurement',
  'Medical Dealer / Institutional Distributor',
] as const;

const DELIVERY_ZONES = [
  'Chennai Metro — Priority 24-Hr Dispatch',
  'Chengalpattu / Kanchipuram / Tiruvallur',
  'Coimbatore / Erode / Salem',
  'Madurai / Trichy / Thanjavur',
  'Vellore / Hosur / Tirunelveli',
  'Other Tamil Nadu District',
] as const;

export function InquirySection({
  attachedQuoteSummary,
  onClearAttachedQuote,
}: InquirySectionProps) {
  const [doctorName, setDoctorName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [specialty, setSpecialty] = useState<string>(SPECIALTIES[0]);
  const [zone, setZone] = useState<string>(DELIVERY_ZONES[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (attachedQuoteSummary) {
      setNotes(attachedQuoteSummary);
    }
  }, [attachedQuoteSummary]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/[\s+-]/g, '');
    if (doctorName.trim().length < 2) {
      setError('Please enter your name or procurement contact name.');
      return;
    }
    if (clinicName.trim().length < 2) {
      setError('Please enter your clinic, hospital, or organization name.');
      return;
    }
    if (!/^\d{10,12}$/.test(cleanPhone)) {
      setError('Please enter a valid 10-digit Indian mobile or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    const code = `BHR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    onClearAttachedQuote();
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Boharras Inc. (Hygynkart),\n` +
      `Inquiry Ref: ${submittedRef || 'Direct Enquiry'}\n` +
      `Name: ${doctorName || 'Doctor / Procurement'}\n` +
      `Clinic/Hospital: ${clinicName || 'Chennai Practice'}\n` +
      `Specialty: ${specialty}\n` +
      `Region: ${zone}\n` +
      `Phone: ${phone}\n` +
      `Requirements:\n${notes || 'Please share latest surgical disposables wholesale price list & sample kit details.'}`
  )}`;

  return (
    <section
      id="inquiry"
      className="relative bg-[#07090C] border-t border-white/[0.08]"
      style={{ paddingBlock: 'var(--hm-sec-y)' }}
    >
      <div
        className="max-w-[1680px] mx-auto"
        style={{ paddingInline: 'var(--hm-gutter)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Trade Desk Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e27b47] mb-3">
                05. B2B & Clinical Inquiry Desk
              </p>
              <h2
                className="font-light tracking-[-0.02em] text-white leading-[1.08]"
                style={{ fontSize: 'var(--h-title)' }}
              >
                Request Institutional Pricing or a Clinical Sample Kit.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.7] text-white/68 max-w-[46ch]">
                Dedicated wholesale desk for surgeons, hospital procurement officers, and
                medical dealers. Receive formal GST quotations and physical fabric/glove
                samples from our Mint Street office.
              </p>
            </div>

            <div className="border-t border-white/[0.10] pt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-4 h-4 text-[#e27b47] shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Mint Street Flagship Office
                  </p>
                  <p className="text-[14px] text-white mt-1">
                    {BUSINESS_INFO.addressLine1}
                  </p>
                  <p className="text-[13px] text-white/60">
                    {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneCall
                  className="w-4 h-4 text-[#e27b47] shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Direct Trade & WhatsApp Desk
                  </p>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block font-mono text-[15px] text-white hover:text-[#e27b47] transition-colors mt-1 tabular-nums"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                  <p className="text-[12.5px] text-white/55 mt-0.5">
                    Mon – Sat · 10:00 AM – 7:30 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7 bg-[#0C0F14] border border-white/[0.12] p-6 sm:p-8 lg:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-6">
                <div className="flex items-center gap-3 text-[#e27b47]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                    Inquiry Logged · Reference {submittedRef}
                  </span>
                </div>

                <div>
                  <h3 className="text-[24px] font-light text-white">
                    Thank you, {doctorName}.
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-white/70">
                    Your surgical supply request for{' '}
                    <strong className="font-medium text-white">{clinicName}</strong> ({zone})
                    is ready. For fastest Chennai same-day dispatch or sample drop, send your
                    formatted reference directly to our Mint Street WhatsApp trade desk below.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pov-chamfer-sm inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#d2551e] hover:bg-[#e27b47] text-white font-mono text-[11px] uppercase tracking-[0.18em] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                    <span>Send via WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setDoctorName('');
                      setClinicName('');
                      setPhone('');
                      setEmail('');
                      setNotes('');
                    }}
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/65 hover:text-white border-b border-white/25 pb-1 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="doctor-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Doctor / Buyer Name *
                    </label>
                    <input
                      id="doctor-name"
                      type="text"
                      required
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      placeholder="Dr. Rajeshwari Natarajan"
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#e27b47] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Hospital / Clinic / Firm *
                    </label>
                    <input
                      id="clinic-name"
                      type="text"
                      required
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                      placeholder="Apollo / Private Surgical Clinic"
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#e27b47] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="specialty"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Clinical Specialty
                    </label>
                    <select
                      id="specialty"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[13.5px] text-white focus:outline-none focus:border-[#e27b47] transition-colors"
                    >
                      {SPECIALTIES.map((sp) => (
                        <option key={sp} value={sp} className="bg-[#0C0F14] text-white">
                          {sp}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="delivery-zone"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Supply Region (Tamil Nadu)
                    </label>
                    <select
                      id="delivery-zone"
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[13.5px] text-white focus:outline-none focus:border-[#e27b47] transition-colors"
                    >
                      {DELIVERY_ZONES.map((dz) => (
                        <option key={dz} value={dz} className="bg-[#0C0F14] text-white">
                          {dz}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[14px] text-white font-mono tabular-nums placeholder:text-white/30 focus:outline-none focus:border-[#e27b47] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@clinic.in"
                      className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#e27b47] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="requirements"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/55 mb-2"
                  >
                    Required Surgical Disposables / Monthly Quantities
                  </label>
                  <textarea
                    id="requirements"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify gowns, nitrile/latex glove sizes, N95 masks, sterilization wraps, or request a sample kit drop in Chennai..."
                    className="w-full px-3.5 py-3 bg-[#07090C] border border-white/[0.14] text-[13.5px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#e27b47] transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="font-mono text-[11px] text-[#e27b47] border border-[#d2551e]/50 bg-[#d2551e]/10 px-4 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="pov-chamfer-sm px-8 py-3.5 bg-[#d2551e] hover:bg-[#e27b47] text-white font-mono text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0"
                  >
                    Request Wholesale Quote
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    GST Invoices · Direct Mint Street Fulfillment
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
