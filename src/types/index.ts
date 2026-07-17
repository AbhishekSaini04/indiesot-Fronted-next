/**
 * Barrel. PART8: "Export interfaces from src/types. Share common types."
 *
 * Consumers may import from either `@/types` or the concrete module; the barrel
 * exists so that cross-cutting imports read as one line.
 */

export type {
  ArchitectureDiagram,
  ArchitectureNode,
  AsyncState,
  ButtonVariant,
  CallToAction,
  Icon,
  LegalPage,
  Paginated,
  Principle,
  ProcessStep,
  SocialLink,
  UseCase,
} from '@/types/common';

export type { Author, BlogCategory, BlogPost } from '@/types/blog';
export type { Benefit, Career, CareersPage, EmploymentType } from '@/types/career';
export type {
  Certificate,
  CertificateStatistics,
  CertificateStatus,
  CertificateType,
} from '@/types/certificate';
export type { Company, ContactDetails } from '@/types/company';
export type { FAQ, FAQCategory } from '@/types/faq';
export type {
  ApplicationSubmission,
  ContactSubject,
  ContactSubmission,
  FieldError,
  SubmissionResult,
} from '@/types/forms';
export type { Footer, FooterColumn, Navigation, NavLink } from '@/types/navigation';
export type { ArticleMetadata, BuildMetadataInput, PageMetadata } from '@/types/page-metadata';
export type {
  CaseStudy,
  Product,
  ProductFeature,
  ProductStatus,
  RoadmapItem,
  RoadmapPhase,
  RoadmapPhaseGroup,
  TechCategory,
  TechItem,
  TechStack,
} from '@/types/product';
export type {
  BlogRepository,
  CareerRepository,
  ContactRepository,
  ProductRepository,
} from '@/types/repositories';
export type { Industry, ServiceGroup } from '@/types/service';
export type { SiteConfig } from '@/types/site';
