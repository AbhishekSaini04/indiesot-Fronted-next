import { Mail, MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/lib/site';
import { emailHref, whatsappHref } from '@/lib/contact-links';

/** The closing band on every marketing page: one ask, three ways to answer it. */
export function ContactBand() {
  const whatsapp = whatsappHref();
  return (
    <section aria-labelledby="contact-band-title" className="surface-inverse">
      <Container size="wide">
        <div className="flex flex-col gap-4 py-20 lg:py-24">
          <p className="text-h4 text-ink-muted">Next step</p>
          <div>
            <h2 id="contact-band-title" className="max-w-3xl text-display-l text-ink">
              Tell us what you need built.
            </h2>
            <p className="mt-5 max-w-narrow text-body-lg text-ink-muted">
              A few lines are enough. We reply with questions, or a time for a free call.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={ROUTES.contact} size="lg">
                Book a free call
              </Button>
              {whatsapp ? (
                <Button
                  href={whatsapp}
                  size="lg"
                  variant="secondary"
                  iconLeft={MessageCircle}
                  className="border-line text-ink hover:bg-transparent hover:text-accent"
                >
                  WhatsApp
                </Button>
              ) : null}
              <Button
                href={emailHref()}
                size="lg"
                variant="ghost"
                iconLeft={Mail}
                className="text-ink hover:bg-transparent hover:text-accent"
              >
                {SITE.email}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
