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
export async function submitContact(s: ContactSubmission): Promise<SubmissionResult> {
  const subject = `Website enquiry: ${s.subject}`;
  const key: string = SITE.web3formsKey;

  if (!key) {
    window.location.href = emailHref(subject, asText(s));
    return {
      ok: true,
      message: `Your email app should now be open with the message ready. Press send there. If nothing opened, write to ${SITE.email}.`,
    };
  }

  try {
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
    return { ok: true, message: `Sent. We will reply to ${s.email}.` };
  } catch {
    return {
      ok: false,
      message: `The message did not send. Your text is still in the form; try again, or email ${SITE.email} directly.`,
    };
  }
}
