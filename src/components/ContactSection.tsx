import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  createSubmissionFingerprint,
  validateContactForm,
} from '../utils/portfolioLogic';
import type { ContactFormInput } from '../types/portfolio';

export function ContactSection() {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [submittedFingerprints, setSubmittedFingerprints] = useState<string[]>([]);

  const handleChange = (field: keyof ContactFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setStatus('error');
      setFeedbackMessage('Проверьте корректность заполненных полей.');
      return;
    }

    const fingerprint = createSubmissionFingerprint(form);
    if (submittedFingerprints.includes(fingerprint)) {
      setStatus('error');
      setFeedbackMessage(
        'Это сообщение уже отправлено. Измените текст или тему, чтобы отправить новое обращение.'
      );
      return;
    }

    setFieldErrors({});
    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Partial<Record<keyof ContactFormInput, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus('error');
        setFeedbackMessage(
          data.error || 'Не удалось отправить сообщение. Попробуйте ещё раз.'
        );
        return;
      }

      setSubmittedFingerprints((prev) => [...prev, fingerprint]);
      setStatus('success');
      setFeedbackMessage(
        data.message || 'Сообщение успешно отправлено. Спасибо за обращение!'
      );
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Ошибка соединения с сервером. Проверьте подключение и попробуйте снова.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Info & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-12"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#858585] uppercase mb-5">
                06 / СОТРУДНИЧЕСТВО И ЗАПРОСЫ
              </p>
              <h2 className="font-serif font-normal text-white uppercase tracking-[-0.02em] leading-[0.95] text-[clamp(2.25rem,4.8vw,4.25rem)] text-balance">
                ЕСТЬ ИДЕЯ?{' '}
                <br />
                ДАВАЙТЕ СОЗДАДИМ.
              </h2>
              <p className="mt-6 text-[#D5D5D5] text-base leading-relaxed max-w-md">
                Открыт к обсуждению цифровых продуктов, задач в продуктовом и
                проектном менеджменте, систематизации бизнес-процессов и
                совместных инициатив.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {siteConfig.socials.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    channel.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="py-4 flex items-center justify-between gap-4 group hover:bg-white/[0.02] transition-colors px-1"
                >
                  <div>
                    <span className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase">
                      {channel.name}
                    </span>
                    <span className="text-sm sm:text-base text-white group-hover:text-[#E44732] transition-colors">
                      {channel.handle}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#858585] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#0A0A0A] border border-white/[0.1] p-6 sm:p-8 lg:p-10"
          >
            <div className="pb-5 mb-7 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs tracking-[0.16em] text-white uppercase">
                ФОРМА ОБРАТНОЙ СВЯЗИ
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#858585]">
                ОТВЕТ В ТЕЧЕНИЕ 24 ЧАСОВ
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2"
                  >
                    ИМЯ
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Ваше имя"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`w-full bg-[#111111] border px-4 py-3 text-sm text-white placeholder:text-[#555555] focus:outline-none transition-colors ${
                      fieldErrors.name
                        ? 'border-[#E44732]'
                        : 'border-white/[0.12] focus:border-white'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E44732]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full bg-[#111111] border px-4 py-3 text-sm text-white placeholder:text-[#555555] focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? 'border-[#E44732]'
                        : 'border-white/[0.12] focus:border-white'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E44732]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2"
                >
                  ТЕМА
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Тема обращения или проекта"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className={`w-full bg-[#111111] border px-4 py-3 text-sm text-white placeholder:text-[#555555] focus:outline-none transition-colors ${
                    fieldErrors.subject
                      ? 'border-[#E44732]'
                      : 'border-white/[0.12] focus:border-white'
                  }`}
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#E44732]">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.16em] text-[#858585] uppercase mb-2"
                >
                  СООБЩЕНИЕ
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Расскажите о задаче, идее или предложении..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  className={`w-full bg-[#111111] border px-4 py-3 text-sm text-white placeholder:text-[#555555] focus:outline-none transition-colors resize-y ${
                    fieldErrors.message
                      ? 'border-[#E44732]'
                      : 'border-white/[0.12] focus:border-white'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#E44732]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Submission Feedback Banner */}
              {feedbackMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-4 border flex items-start gap-3 text-sm ${
                    status === 'success'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      : 'bg-[#B9372B]/15 border-[#E44732]/50 text-[#FFD4CE]'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle size={18} className="shrink-0 mt-0.5 text-[#E44732]" />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-8 py-3.5 min-h-[46px] bg-[#E44732] hover:bg-[#B9372B] disabled:opacity-60 text-white font-mono text-xs font-medium tracking-[0.16em] uppercase inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Send size={14} />
                  <span>
                    {status === 'submitting' ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ СООБЩЕНИЕ'}
                  </span>
                </button>

                <span className="font-mono text-[11px] text-[#555555]">
                  ПРЯМАЯ ОТПРАВКА · ПОРТФОЛИО SHAKAR
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
