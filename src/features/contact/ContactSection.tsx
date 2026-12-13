import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, FileArchive, Mail, Send } from 'lucide-react';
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
import { Badge } from '@/design-system/Badge';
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
  { value: 'publishing', label: 'Publishing / Partnership' },
  { value: 'feedback', label: 'Player Feedback / Bug Report' },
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
        message: 'Could not send message right now. Please try again shortly.',
      });
    }
  };

  return (
    <SectionShell
      id="contact"
      eyebrow="Connect // Press & Inquiries"
      title="Get in Touch"
      subtitle="Questions about Unparallel 2D, Gravity Board 2D, press coverage, or collaboration? Drop a note below. Dummy placeholders are currently wired for easy swap-in."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels & Socials */}
        <div className="space-y-5 lg:col-span-5">
          <Surface className="p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
                Direct Channels
              </span>
              <Badge tone="placeholder">Placeholders</Badge>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[#7CC4FA]" />
                <div>
                  <p className="text-xs font-mono uppercase text-[#5D7AA3]">
                    Studio Email
                  </p>
                  <p className="text-sm font-medium text-[#E4F1FF]">
                    {profile.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileArchive className="mt-0.5 h-4 w-4 text-[#7CC4FA]" />
                <div>
                  <p className="text-xs font-mono uppercase text-[#5D7AA3]">
                    Press &amp; Media Kit
                  </p>
                  <p className="text-sm font-medium text-[#E4F1FF]">
                    {profile.pressEmailPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-[#9BB8DB]">
                    Logos, key art, and fact sheets bundle slot ready to link.
                  </p>
                </div>
              </div>
            </div>
          </Surface>

          <Surface className="p-6">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
              Community &amp; Links
            </span>
            <ul className="mt-4 divide-y divide-[#7CC4FA]/12">
              {profile.socials.map((social) => (
                <li key={social.id} className="py-3 first:pt-0 last:pb-0">
                  <a
                    href={social.url}
                    target={social.isPlaceholder ? undefined : '_blank'}
                    rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between gap-3 text-sm transition hover:text-[#E4F1FF]"
                  >
                    <div>
                      <p className="font-medium text-[#E4F1FF] group-hover:text-[#7CC4FA]">
                        {social.label}
                      </p>
                      <p className="font-mono text-xs text-[#5D7AA3]">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#5D7AA3] transition group-hover:text-[#E4F1FF]" />
                  </a>
                </li>
              ))}
            </ul>
          </Surface>
        </div>

        {/* Right: Contact Form */}
        <Surface className="p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-[#E4F1FF]">Send a Message</h3>
              <p className="mt-1 text-xs text-[#9BB8DB]">
                Backed by a swappable <code className="text-[#7CC4FA]">IContactTransport</code> interface.
              </p>
            </div>
            <Badge tone="placeholder">Preview Transport</Badge>
          </div>

          {submission.kind === 'succeeded' ? (
            <div
              role="status"
              className="rounded-xl border border-teal-300/35 bg-teal-400/10 p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                <div>
                  <p className="font-semibold text-[#E4F1FF]">
                    Message Validated ({submission.receipt.referenceId})
                  </p>
                  <p className="mt-1.5 text-sm text-[#C9E8FF]">
                    {submission.receipt.notice}
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => setSubmission({ kind: 'idle' })}
                  >
                    Send Another Note
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9BB8DB]"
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
                    placeholder="Alex Mercer"
                    className="mt-1.5 w-full rounded-lg border border-[#7CC4FA]/25 bg-[#050625] px-3.5 py-2.5 text-sm text-[#E4F1FF] placeholder:text-[#5D7AA3] focus:border-[#7CC4FA] focus:outline-none focus:ring-2 focus:ring-[#7CC4FA]/30"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[#9BB8DB]"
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
                    placeholder="alex@studio.com"
                    className="mt-1.5 w-full rounded-lg border border-[#7CC4FA]/25 bg-[#050625] px-3.5 py-2.5 text-sm text-[#E4F1FF] placeholder:text-[#5D7AA3] focus:border-[#7CC4FA] focus:outline-none focus:ring-2 focus:ring-[#7CC4FA]/30"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs uppercase tracking-wider text-[#9BB8DB]"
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
                  className="mt-1.5 w-full rounded-lg border border-[#7CC4FA]/25 bg-[#050625] px-3.5 py-2.5 text-sm text-[#E4F1FF] focus:border-[#7CC4FA] focus:outline-none focus:ring-2 focus:ring-[#7CC4FA]/30"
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
                  className="block font-mono text-xs uppercase tracking-wider text-[#9BB8DB]"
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
                  placeholder="Tell us what you're reaching out about..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#7CC4FA]/25 bg-[#050625] px-3.5 py-2.5 text-sm text-[#E4F1FF] placeholder:text-[#5D7AA3] focus:border-[#7CC4FA] focus:outline-none focus:ring-2 focus:ring-[#7CC4FA]/30"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                ) : null}
              </div>

              {submission.kind === 'failed' ? (
                <p role="alert" className="text-xs text-rose-300">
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
                  {submission.kind === 'submitting'
                    ? 'Dispatching...'
                    : 'Send Message'}
                </Button>
              </div>
            </form>
          )}
        </Surface>
      </div>
    </SectionShell>
  );
}
