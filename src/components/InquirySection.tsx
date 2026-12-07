import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Truck,
} from 'lucide-react';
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

  const wholesaleWaUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Dr.Bohrras / Boharras Inc. (Hygynkart)! I would like wholesale rates for surgical disposables and institutional hospital orders.'
  )}`;

  const inquiryWaUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Dr.Bohrras / Boharras Inc. (Hygynkart),\n` +
      `Ref: ${submittedRef || 'Direct Enquiry'}\n` +
      `Name: ${doctorName || 'Doctor / Procurement'}\n` +
      `Hospital/Clinic: ${clinicName || 'Chennai Practice'}\n` +
      `Specialty: ${specialty}\n` +
      `Region: ${zone}\n` +
      `Phone: ${phone}\n` +
      `Requirements:\n${notes || 'Please share wholesale price list and sample kit details.'}`
  )}`;

  return (
    <section id="inquiry" className="bg-white">
      {/* Dr.Bohrras Brand Institutional Wholesale Strip */}
      <div className="bg-[#13417C] text-white border-y border-[#0B2A54]">
        <div className="brand-container py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[12px] font-semibold text-[#A4DB5D] mb-2">
              50+ Years Wholesale · Full GST Billing Available
            </p>
            <h2 className="font-display text-[26px] md:text-[34px] font-bold text-white leading-tight">
              Hospital, clinic, or dealer bulk orders?
            </h2>
            <p className="mt-2 text-[14px] text-[#DCE8F5]">
              WhatsApp our Mint Street desk for institutional rates, custom OT kits, and
              Chennai sample drops.
            </p>
          </div>

          <a
            href={wholesaleWaUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 bg-[#74B42F] hover:bg-[#82C637] text-[#082144] rounded-lg text-[13px] font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Enquire on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
          </a>
        </div>
      </div>

      {/* 2-Column Contact & Lead Capture Desk */}
      <div className="brand-container py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-[12px] font-semibold text-[#457A16] mb-1.5">
              Direct Trade Desk
            </p>
            <h2 className="font-display text-[32px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.13] text-[#0B2A54]">
              Let’s supply your <span className="text-[#13417C]">practice.</span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.75] text-[#4B607A] max-w-[44ch]">
              Reach our Sowcarpet office directly for formal GST quotations, recurring
              monthly hospital contracts, or physical glove and gown sample kits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <article className="p-5 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#EEF6E6] text-[#457A16] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" strokeWidth={2} />
              </span>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-[#0B2A54] mb-1">
                  Mint Street Office
                </h3>
                <p className="text-[12px] leading-[1.6] text-[#536882]">
                  No. 309, 1st Floor, Manmohan Plaza, Mint Street, Sowcarpet, Chennai
                  600003
                </p>
              </div>
            </article>

            <article className="p-5 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#EEF6E6] text-[#457A16] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
              </span>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-[#0B2A54] mb-1">
                  WhatsApp Desk
                </h3>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[12.5px] font-bold text-[#13417C] hover:text-[#457A16] tabular-nums block transition-colors"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
                <p className="text-[11.5px] text-[#536882] mt-1">
                  Instant rate cards & stock photos
                </p>
              </div>
            </article>

            <article className="p-5 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#EEF6E6] text-[#457A16] flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4" strokeWidth={2} />
              </span>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-[#0B2A54] mb-1">
                  Regional Rollout
                </h3>
                <p className="text-[12px] leading-[1.6] text-[#536882]">
                  24-hr Chennai delivery now; scaling across all Tamil Nadu districts.
                </p>
              </div>
            </article>

            <article className="p-5 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#EEF6E6] text-[#457A16] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" strokeWidth={2} />
              </span>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-[#0B2A54] mb-1">
                  Business Hours
                </h3>
                <p className="text-[12px] leading-[1.6] text-[#536882]">
                  Monday – Saturday
                  <br />
                  10:00 AM – 7:30 PM IST
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-[#F6F9FC] border border-[#D8E3EE] rounded-xl p-6 sm:p-8 lg:p-10">
          {submittedRef ? (
            <div className="py-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[#457A16]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="text-[12px] font-bold uppercase tracking-[0.08em]">
                  Inquiry Logged · Ref {submittedRef}
                </span>
              </div>

              <h3 className="font-display text-[26px] font-bold text-[#0B2A54]">
                Thank you, {doctorName}.
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#4B607A]">
                Your quote request for{' '}
                <strong className="text-[#0B2A54]">{clinicName}</strong> ({zone}) is ready.
                For fastest Chennai dispatch or physical samples, send this reference
                directly to our WhatsApp trade desk below.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={inquiryWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[46px] inline-flex items-center gap-2.5 px-6 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#A4DB5D]" />
                  <span>Send Reference on WhatsApp</span>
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
                  className="text-[13px] font-semibold text-[#13417C] border-b border-[#74B42F] pb-0.5 hover:text-[#0B2A54]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#D8E3EE]">
                <Building2 className="w-5 h-5 text-[#13417C]" strokeWidth={1.8} />
                <h3 className="font-display text-[20px] font-bold text-[#0B2A54]">
                  Request Wholesale Quotation or Sample Kit
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="doctor-name"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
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
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[14px] text-[#0B2A54] placeholder:text-[#8698AE] focus:outline-none focus:border-[#13417C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="clinic-name"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                  >
                    Hospital / Clinic Name *
                  </label>
                  <input
                    id="clinic-name"
                    type="text"
                    required
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    placeholder="Chennai Surgical Clinic"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[14px] text-[#0B2A54] placeholder:text-[#8698AE] focus:outline-none focus:border-[#13417C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="specialty"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                  >
                    Clinical Specialty
                  </label>
                  <select
                    id="specialty"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[13.5px] text-[#0B2A54] focus:outline-none focus:border-[#13417C]"
                  >
                    {SPECIALTIES.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="delivery-zone"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                  >
                    Supply Region
                  </label>
                  <select
                    id="delivery-zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[13.5px] text-[#0B2A54] focus:outline-none focus:border-[#13417C]"
                  >
                    {DELIVERY_ZONES.map((dz) => (
                      <option key={dz} value={dz}>
                        {dz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98400 00000"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[14px] text-[#0B2A54] tabular-nums placeholder:text-[#8698AE] focus:outline-none focus:border-[#13417C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clinic@example.in"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[14px] text-[#0B2A54] placeholder:text-[#8698AE] focus:outline-none focus:border-[#13417C]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="requirements"
                  className="block text-[12px] font-semibold text-[#354E6E] mb-1.5"
                >
                  Required Surgical Disposables & Quantities
                </label>
                <textarea
                  id="requirements"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="List surgical gowns, nitrile/latex gloves, N95 masks, sterilization wraps, or ask for a Chennai sample drop..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#D8E3EE] rounded-lg text-[14px] text-[#0B2A54] placeholder:text-[#8698AE] focus:outline-none focus:border-[#13417C] resize-y"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-[12.5px] font-semibold text-[#9B2C2C] bg-[#FFF5F5] border border-[#FEB2B2] rounded-lg px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="min-h-[46px] px-7 bg-[#13417C] hover:bg-[#1A5299] text-white rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Submit Quote Inquiry
                </button>
                <span className="text-[12px] text-[#536882]">
                  Direct Mint Street wholesale billing · +5% GST
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
