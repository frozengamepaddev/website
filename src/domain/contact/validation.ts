export type InquiryTopic = 'general' | 'press' | 'publishing' | 'feedback';

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly topic: InquiryTopic;
  readonly message: string;
}

export type ContactFieldErrorMap = Partial<Record<keyof ContactPayload, string>>;

export type ValidationResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly errors: ContactFieldErrorMap };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  raw: ContactPayload,
): ValidationResult<ContactPayload> {
  const name = raw.name.trim();
  const email = raw.email.trim();
  const message = raw.message.trim();
  const errors: ContactFieldErrorMap = {};

  if (name.length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  } else if (name.length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (message.length < 12) {
    errors.message = 'Please share a bit more detail (at least 12 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      topic: raw.topic,
      message,
    },
  };
}
