import { SITE } from '@/lib/site';

/** '' when no WhatsApp number is configured — callers hide the button. */
export function whatsappHref(text = 'Hi IndieSoft, I would like to discuss a project.'): string {
  const digits = SITE.whatsapp.replace(/\D/g, '');
  if (!digits) return '';
  return `${SITE.whatsappBase}${digits}?text=${encodeURIComponent(text)}`;
}

export function emailHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${SITE.email}${query ? `?${query}` : ''}`;
}
