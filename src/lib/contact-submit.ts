import { emailHref } from '@/lib/contact-links';
import { SITE } from '@/lib/site';
import type { ContactSubmission, SubmissionResult } from '@/types/forms';

function asText(s: ContactSubmission): string {
  return [
    `Name: ${s.name}`,
    `Email: ${s.email}`,
    s.phone ? `Phone / WhatsApp: ${s.phone}` : '',
    s.company ? `Business: ${s.company}` : '',
    `Needs: ${s.subject}`,
    s.budget ? `Budget: ${s.budget}` : '',
    '',
    s.message,
  ]
    .filter((line, i, all) => line !== '' || all[i - 1] !== '')
    .join('\n');
}

/**
 * Delivers an enquiry. With a Web3Forms key it lands in the inbox directly; without
 * one, the visitor's own email app opens with the message written for them.
 */
/**
 * At most a few sends per browser in a short time, so a stuck finger or a looping
 * script cannot flood the inbox. ponytail: client-side only; the hard limit is the
 * one set on the Web3Forms side (allowed domain, captcha).
 */
const SEND_LIMIT = 3;
const SEND_WINDOW_MS = 10 * 60 * 1000;
const SENDS_KEY = 'indiesoft-contact-sends';

function recentSends(now: number): number[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(SENDS_KEY) ?? '[]');
    return Array.isArray(raw)
      ? raw.filter((t): t is number => typeof t === 'number' && now - t < SEND_WINDOW_MS)
      : [];
  } catch {
    return [];
  }
}

function rememberSend(now: number): void {
  try {
    localStorage.setItem(SENDS_KEY, JSON.stringify([...recentSends(now), now]));
  } catch {
    // Storage blocked (private mode): the limit simply does not apply.
  }
}

export async function submitContact(s: ContactSubmission): Promise<SubmissionResult> {
  const now = Date.now();
  if (recentSends(now).length >= SEND_LIMIT) {
    return {
      ok: false,
      message: `You have sent several messages in the last few minutes. Please wait a little, or email ${SITE.email} directly.`,
    };
  }
  const subject = `Website enquiry: ${s.subject}`;
  const formspreeUrl: string = SITE.formspreeEndpoint;
  const key: string = SITE.web3formsKey;

  if (!formspreeUrl && !key) {
    window.location.href = emailHref(subject, asText(s));
    return {
      ok: true,
      message: `Your email app should now be open with the message ready. Press send there. If nothing opened, write to ${SITE.email}.`,
    };
  }

  try {
    if (formspreeUrl) {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          name: s.name,
          email: s.email,
          ...(s.phone ? { phone: s.phone } : {}),
          ...(s.company ? { company: s.company } : {}),
          subject: s.subject,
          ...(s.budget ? { budget: s.budget } : {}),
          message: s.message,
        }),
      });
      const data = (await response.json()) as { ok?: boolean };
      if (!response.ok || data.ok === false) throw new Error('rejected');
      rememberSend(now);
      return { ok: true, message: `Sent. We will reply to ${s.email}.` };
    }

    const response = await fetch(SITE.web3formsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject,
        from_name: `${SITE.name} website`,
        replyto: s.email,
        name: s.name,
        email: s.email,
        message: asText(s),
      }),
    });
    const data = (await response.json()) as { success?: boolean };
    if (!response.ok || !data.success) throw new Error('rejected');
    rememberSend(now);
    return { ok: true, message: `Sent. We will reply to ${s.email}.` };
  } catch {
    return {
      ok: false,
      message: `The message did not send. Your text is still in the form; try again, or email ${SITE.email} directly.`,
    };
  }
}
