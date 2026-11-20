'use client';

import { useSearchParams } from 'next/navigation';

import { ContactForm } from '@/components/forms/contact-form';
import type { ContactBudget, ContactSubject } from '@/types/forms';

interface ProductOption {
  readonly slug: string;
  readonly name: string;
}

interface ProductContactFormProps {
  readonly subjects: readonly ContactSubject[];
  readonly budgets: readonly ContactBudget[];
  readonly products: readonly ProductOption[];
}

/** Reads an optional product query in the browser so `/contact` stays statically rendered. */
export function ProductContactForm({ subjects, budgets, products }: ProductContactFormProps) {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get('product');
  const productName = products.find((product) => product.slug === productSlug)?.name;

  return <ContactForm subjects={subjects} budgets={budgets} productName={productName} />;
}
