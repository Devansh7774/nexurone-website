'use client';

import { useEffect, useRef, useState } from 'react';
import ContactInfoItems from '@/components/contact/ContactInfoItems';
import FoldSend from '@/components/contact/FoldSend';
import LaserFlow from '@/components/contact/LaserFlow';
import RecaptchaV2 from '@/components/forms/RecaptchaV2';

export default function ContactUs() {
  const recaptchaRef = useRef(null);
  const cardRef = useRef(null);
  const laserStageRef = useRef(null);
  const [beamPosition, setBeamPosition] = useState(0.5);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [recaptchaToken, setRecaptchaToken] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSend() {
    setStatus({ type: '', message: '' });
    const token = recaptchaToken || recaptchaRef.current?.getValue() || '';
    if (!token) {
      throw new Error('Please complete the captcha.');
    }

    let res;
    let data;
    try {
      res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, recaptchaToken: token }),
      });
      data = await res.json();
    } catch {
      recaptchaRef.current?.reset();
      throw new Error('Something went wrong. Please try again.');
    }

    if (!res.ok) {
      recaptchaRef.current?.reset();
      throw new Error(data.error || 'Failed to submit your query.');
    }

    setForm({ name: '', email: '', phone: '', message: '' });
    recaptchaRef.current?.reset();
  }

  useEffect(() => {
    const stage = laserStageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return undefined;

    const place = () => {
      const parent = stage.parentElement;
      if (!parent) return;
      const cardBox = card.getBoundingClientRect();
      const parentBox = parent.getBoundingClientRect();
      const margin = window.innerWidth < 1024 ? 28 : 120;
      const left = Math.max(8, cardBox.left - margin);
      const right = Math.min(window.innerWidth - 4, cardBox.right + Math.max(margin, 150));
      const width = Math.max(1, right - left);
      stage.style.left = `${left - parentBox.left}px`;
      stage.style.right = 'auto';
      stage.style.width = `${width}px`;
      stage.style.transform = 'none';
      stage.style.translate = 'none';
      setBeamPosition((cardBox.left + cardBox.width * 0.88 - left) / width);
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(card);
    window.addEventListener('resize', place);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left Column - Contact Info */}
          <div>
            <div className="mb-6 inline-block rounded bg-[#e2e8f0] px-3 py-1 text-sm font-semibold uppercase tracking-wide text-[#1e293b]">
              HAVE QUESTIONS?
            </div>
            <h1 className="mb-4 text-4xl font-bold text-gray-900">
              Contact Information
            </h1>
            <p className="text-gray-500 mb-12 max-w-md text-sm leading-relaxed">
              Reach our team by phone, email, or the form below. We respond to new inquiries within one business day.
            </p>

            <ContactInfoItems showLocations className="space-y-6" />
          </div>

          {/* Right Column - Form aligned with Contact Information title */}
          <div className="relative pt-28 pr-4 sm:pt-32 sm:pr-6 lg:pt-14 lg:pr-16">
            <div
              ref={laserStageRef}
              className="pointer-events-none absolute left-1/2 -top-6 -bottom-20 w-[calc(100%+2.5rem)] -translate-x-1/2 lg:-top-36 lg:-bottom-24 lg:w-[calc(100%+12rem)]"
            >
              <LaserFlow
                surfaceRef={cardRef}
                theme="light"
                color="#0072ff"
                beamPosition={beamPosition}
                flowSide="right"
                intensity={1.7}
                beamWidth={1.45}
                flare={1.45}
                spread={1.25}
                spill={0.85}
                fog={0.06}
                dust={1.05}
                streaks={1.1}
                dots={0.55}
                pulse={1.2}
                speed={1.25}
                seed={3}
                mouseInteraction
                intro
              />
            </div>
            <div
              ref={cardRef}
              className="relative z-10 rounded-[20px] bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10 lg:p-12"
            >
              <h2 className="mb-10 text-3xl font-bold text-gray-900">
                How can we help you?
              </h2>

              <form className="space-y-8" onSubmit={(e) => e.preventDefault()} aria-label="Contact form">
              <div>
                <label htmlFor="contact-name" className="sr-only">Name</label>
                <input 
                  id="contact-name"
                  type="text" 
                  name="name"
                  autoComplete="name"
                  placeholder="Name" 
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  required
                  className="w-full border-b border-gray-200 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563eb] transition-colors bg-transparent text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="contact-email" className="sr-only">Email</label>
                  <input 
                    id="contact-email"
                    type="email" 
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="Email*" 
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full border-b border-gray-200 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563eb] transition-colors bg-transparent text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="sr-only">Phone</label>
                  <input 
                    id="contact-phone"
                    type="tel" 
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Phone" 
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full border-b border-gray-200 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563eb] transition-colors bg-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">Message</label>
                <textarea 
                  id="contact-message"
                  name="message"
                  placeholder="Message or Requirement *" 
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className="w-full border-b border-gray-200 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2563eb] transition-colors bg-transparent resize-none text-sm"
                ></textarea>
              </div>

              <RecaptchaV2 ref={recaptchaRef} onChange={setRecaptchaToken} />

              {/* Submit Button */}
              <div className="pt-2">
                <FoldSend
                  type="submit"
                  className="fold-send--contact"
                  onSend={handleSend}
                  onSuccess={() =>
                    setStatus({
                      type: 'success',
                      message: 'Thanks! Your query has been submitted successfully.',
                    })
                  }
                  onError={(error) =>
                    setStatus({
                      type: 'error',
                      message: error?.message || 'Something went wrong. Please try again.',
                    })
                  }
                  label="Get In Touch"
                  pendingLabel="Sending"
                  successLabel="Sent"
                  retryLabel="Try again"
                  background="#0072ff"
                  color="#ffffff"
                  successColor="#ffffff"
                  errorColor="#ffffff"
                  flightColor="#0072ff"
                  width={166}
                  height={50}
                  radius={15}
                  foldDuration={480}
                  flightDuration={570}
                  resetDelay={1700}
                />
                {status.message && (
                  <p
                    className={`mt-4 text-sm font-medium ${
                      status.type === 'success' ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
