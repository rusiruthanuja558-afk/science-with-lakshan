import { useState } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { submitContactMessage } from '../lib/firestoreService';
import { parseFriendlyError } from '../lib/firebase';
import {
  formatWhatsAppUrl,
  sanitizeSafeUrl,
  validateContactForm,
  ValidationErrors,
} from '../utils/validation';

export function ContactPage() {
  const { settings } = useAuth();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const waUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    'Hello Sir, I would like information about Science with Lakshan classes.'
  );
  const fbUrl = sanitizeSafeUrl(settings.facebookUrl);
  const ttUrl = sanitizeSafeUrl(settings.tiktokUrl);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const errs = validateContactForm({ name, mobile, email, message });
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      await submitContactMessage({ name, mobile, email, message });
      setSent(true);
      setName('');
      setMobile('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setSubmitError(parseFriendlyError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#2196D2]">Get in Touch</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#183153] tracking-tight">
              Contact Us
            </h1>
            <p className="text-[#64748B] leading-relaxed">
              Have a question about physical classes, online Zoom batches, or student portal access? Message directly on WhatsApp or send an inquiry using the form.
            </p>
          </div>

          <div className="edu-card rounded-2xl p-6 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#64748B]">Official WhatsApp</p>
              <p className="text-xl font-bold text-[#183153] tabular-nums">
                {settings.whatsappNumber}
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="pt-5 border-t border-[#DDF2FF] space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-0.5">Facebook</p>
                {fbUrl ? (
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2196D2] hover:text-[#183153] hover:underline underline-offset-4"
                  >
                    {settings.facebookName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <p className="font-semibold text-[#183153]">
                    {settings.facebookName}{' '}
                    <span className="font-normal text-xs text-[#64748B]">(profile link pending in Admin)</span>
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-0.5">TikTok</p>
                {ttUrl ? (
                  <a
                    href={ttUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2196D2] hover:text-[#183153] hover:underline underline-offset-4"
                  >
                    {settings.tiktokName}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <p className="font-semibold text-[#183153]">
                    {settings.tiktokName}{' '}
                    <span className="font-normal text-xs text-[#64748B]">(profile link pending in Admin)</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="edu-card rounded-2xl p-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-bold text-[#183153]">Message Sent</h2>
              <p className="text-sm text-[#64748B] max-w-md mx-auto">
                Thank you for reaching out. Your inquiry has been delivered to the teacher’s Admin Dashboard.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-5 py-2.5 rounded-xl btn-blue-gradient text-sm font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="edu-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <h2 className="text-xl font-bold text-[#183153]">Send an Inquiry</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#183153] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-mobile" className="block text-sm font-medium text-[#183153] mb-1.5">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="contact-mobile"
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="077 015 4169"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm tabular-nums focus:border-[#2196D2] focus:outline-none"
                  />
                  {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#183153] mb-1.5">
                  Email Address (optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#183153] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none resize-y"
                />
                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl btn-blue-gradient disabled:opacity-60 text-sm font-bold"
              >
                {submitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
