import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Newspaper, Send } from 'lucide-react';
import type { StudioProfile } from '@/domain/studio/types';
import {
  validateContactPayload,
  type ContactFieldErrorMap,
  type ContactPayload,
  type InquiryTopic,
} from '@/domain/contact/validation';
import type {
  ContactReceipt,
  IContactTransport,
} from '@/domain/contact/contactService';
import { Button } from '@/design-system/Button';
import { SectionShell } from '@/design-system/SectionShell';
import { Surface } from '@/design-system/Surface';

interface ContactSectionProps {
  readonly profile: StudioProfile;
  readonly transport: IContactTransport;
}

type SubmissionState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'submitting' }
  | { readonly kind: 'succeeded'; readonly receipt: ContactReceipt }
  | { readonly kind: 'failed'; readonly message: string };

const INITIAL_FORM: ContactPayload = {
  name: '',
  email: '',
  topic: 'general',
  message: '',
};

const TOPIC_OPTIONS: readonly { readonly value: InquiryTopic; readonly label: string }[] = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'press', label: 'Press & Media' },
  { value: 'publishing', label: 'Publishing & Partnerships' },
  { value: 'feedback', label: 'Player Feedback' },
];

export function ContactSection({ profile, transport }: ContactSectionProps) {
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFieldErrorMap>({});
  const [submission, setSubmission] = useState<SubmissionState>({ kind: 'idle' });
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactPayload(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSubmission({ kind: 'submitting' });

    try {
      const receipt = await transport.submit(validation.data, controller.signal);
      setSubmission({ kind: 'succeeded', receipt });
      setForm(INITIAL_FORM);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setSubmission({
        kind: 'failed',
        message: 'Could not send your message right now. Please try again shortly.',
      });
    }
  };

  return (
    <SectionShell
      id="contact"
      surface="subtle"
      eyebrow="Contact"
      title="Say Hello"
      subtitle="Reach out about our games, press coverage, or collaborations—we read every note."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-5 lg:col-span-5">
          <Surface className="p-6">
            <h3 className="text-sm font-semibold text-[#0B0E2C]">Direct Email</h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#1D4ED8]" />
                <div>
                  <p className="text-xs font-medium text-[#7682A4]">General</p>
                  <p className="text-sm font-medium text-[#0B0E2C]">
                    {profile.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Newspaper className="mt-0.5 h-4 w-4 text-[#1D4ED8]" />
                <div>
                  <p className="text-xs font-medium text-[#7682A4]">Press &amp; Media</p>
                  <p className="text-sm font-medium text-[#0B0E2C]">
                    {profile.pressEmailPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </Surface>

          <Surface className="p-6">
            <h3 className="text-sm font-semibold text-[#0B0E2C]">Find Us Online</h3>
            <ul className="mt-4 divide-y divide-[#EEF2F8]">
              {profile.socials.map((social) => (
                <li key={social.id} className="py-3 first:pt-0 last:pb-0">
                  <a
                    href={social.url}
                    target={social.isPlaceholder ? undefined : '_blank'}
                    rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between gap-3 text-sm transition"
                  >
                    <div>
                      <p className="font-medium text-[#0B0E2C] group-hover:text-[#1D4ED8]">
                        {social.label}
                      </p>
                      <p className="text-xs text-[#7682A4]">{social.handle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#7682A4] transition group-hover:text-[#0B0E2C]" />
                  </a>
                </li>
              ))}
            </ul>
          </Surface>
        </div>

        {/* Contact Form */}
        <Surface className="p-6 sm:p-8 lg:col-span-7">
          <h3 className="text-lg font-bold text-[#0B0E2C]">Send a Message</h3>
          <p className="mt-1 text-sm text-[#4A5578]">
            Fill out the form below and we will get back to you soon.
          </p>

          {submission.kind === 'succeeded' ? (
            <div
              role="status"
              className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold text-[#0B0E2C]">
                    Thanks for reaching out!
                  </p>
                  <p className="mt-1 text-sm text-[#4A5578]">
                    Your message was received (Reference {submission.receipt.referenceId}).
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => setSubmission({ kind: 'idle' })}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0B0E2C]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#D5DCEB] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B0E2C] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0B0E2C]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#D5DCEB] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B0E2C] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[#0B0E2C]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={form.topic}
                  onChange={(e) =>
                    setForm({ ...form, topic: e.target.value as InquiryTopic })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#D5DCEB] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B0E2C] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                >
                  {TOPIC_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0B0E2C]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="How can we help?"
                  className="mt-1.5 w-full resize-y rounded-xl border border-[#D5DCEB] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B0E2C] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                ) : null}
              </div>

              {submission.kind === 'failed' ? (
                <p role="alert" className="text-xs text-rose-600">
                  {submission.message}
                </p>
              ) : null}

              <div className="flex items-center justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={submission.kind === 'submitting'}
                >
                  <Send className="h-4 w-4" />
                  {submission.kind === 'submitting' ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          )}
        </Surface>
      </div>
    </SectionShell>
  );
}
