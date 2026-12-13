import type { ContactPayload } from './validation';

export interface ContactReceipt {
  readonly referenceId: string;
  readonly submittedAtIso: string;
  readonly mode: 'placeholder' | 'live';
  readonly notice: string;
}

/**
 * Dependency Inversion seam for contact delivery.
 * Replace `PlaceholderContactTransport` with a Formspree, Resend, or custom
 * webhook adapter in `src/app/App.tsx` without modifying any UI component.
 */
export interface IContactTransport {
  submit(payload: ContactPayload, signal?: AbortSignal): Promise<ContactReceipt>;
}

export class PlaceholderContactTransport implements IContactTransport {
  private readonly simulatedDelayMs: number;

  constructor(simulatedDelayMs = 650) {
    this.simulatedDelayMs = simulatedDelayMs;
  }

  async submit(
    payload: ContactPayload,
    signal?: AbortSignal,
  ): Promise<ContactReceipt> {
    await new Promise<void>((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('Submission cancelled', 'AbortError'));
        return;
      }

      const timer = setTimeout(() => {
        resolve();
      }, this.simulatedDelayMs);

      signal?.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          reject(new DOMException('Submission cancelled', 'AbortError'));
        },
        { once: true },
      );
    });

    const token = Math.random().toString(36).slice(2, 8).toUpperCase();

    return {
      referenceId: `FGS-${token}`,
      submittedAtIso: new Date().toISOString(),
      mode: 'placeholder',
      notice: `Preview mode: "${payload.topic}" message from ${payload.name} was validated locally. Connect a live endpoint in contactService.ts when ready.`,
    };
  }
}
