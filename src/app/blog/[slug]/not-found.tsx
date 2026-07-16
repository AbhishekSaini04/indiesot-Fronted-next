import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';

/**
 * What `dynamicParams = false` renders for a slug outside the closed set.
 *
 * **This is currently the ONLY thing the `[slug]` segment renders**, because `posts`
 * is `[]` and the closed set is empty — every `/blog/*` request lands here. That
 * makes this copy load-bearing rather than a fallback, and it is why it does not say
 * "this post was moved" or "removed": we do not know that. There may simply never
 * have been one at that address.
 *
 * `level={1}` — the page owns the H1 (A-3); EmptyState defaults to 2.
 */
export default function BlogPostNotFound() {
  return (
    <Section>
      <Container>
        <EmptyState
          level={1}
          title="Post not found"
          description="There is no article at this address. The link that brought you here may be out of date — the blog has everything we have published."
          action={{ label: 'View the blog', href: ROUTES.blog }}
          secondaryAction={{ label: 'Go to the homepage', href: ROUTES.home }}
        />
      </Container>
    </Section>
  );
}
