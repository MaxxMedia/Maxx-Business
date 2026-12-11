import type { NewsEntry, RichNode } from '@/lib/block-types';
import { getApiBaseUrl, GraphQLError, gqlRequest } from '@/lib/graphql';
import type {
  ApiResult,
  ContactSubmissionItem,
  CreateContactSubmissionInput,
  CreateJobApplicationInput,
  EmploymentType,
  GqlNewsPost,
  JobApplicationItem,
  JobPostingItem,
  PaginatedJobPostingsResult,
  PaginatedNewsPostsResult,
  TeamMemberItem,
} from '@/lib/types';

export function safeDecodeSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

function formatFallbackDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function mapGqlPostToNewsEntry(post: GqlNewsPost): NewsEntry {
  const bodyNodes = Array.isArray(post.body) ? (post.body as RichNode[]) : [];
  return {
    slug: post.slug,
    title: post.title,
    metaTitle: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || '',
    badge: post.badge || 'NEWS',
    dateIso: post.publishedAt,
    dateFormatted: post.dateFormatted || formatFallbackDate(post.publishedAt),
    image: post.coverImage || '',
    excerpt: post.excerpt || '',
    body: bodyNodes,
    prevPost: post.prevPost
      ? { slug: post.prevPost.slug, title: post.prevPost.title }
      : undefined,
    nextPost: post.nextPost
      ? { slug: post.nextPost.slug, title: post.nextPost.title }
      : undefined,
    relatedPosts: (post.relatedPosts || []).map((rel) => ({
      slug: rel.slug,
      title: rel.title,
      badge: rel.badge || 'NEWS',
      dateFormatted: rel.dateFormatted || formatFallbackDate(rel.publishedAt),
      image: rel.coverImage || '',
    })),
  };
}

function toUnavailableResult<T>(err: unknown): ApiResult<T> {
  const message =
    err instanceof GraphQLError
      ? err.message
      : err instanceof Error
        ? err.message
        : 'Backend service unavailable';
  return {
    data: null,
    backendUnavailable: true,
    error: message,
  };
}

const NEWS_CARD_FIELDS = `
  id
  slug
  title
  metaTitle
  metaDescription
  badge
  category
  tags
  author
  coverImage
  excerpt
  publishedAt
  dateFormatted
  status
  featured
  relatedSlugs
`;

const FEATURED_NEWS_QUERY = `
  query FeaturedNewsPost {
    featuredNewsPost {
      ${NEWS_CARD_FIELDS}
    }
  }
`;

const NEWS_POSTS_QUERY = `
  query NewsPosts(
    $page: Int
    $pageSize: Int
    $badge: String
    $category: String
    $search: String
    $excludeSlug: String
  ) {
    newsPosts(
      page: $page
      pageSize: $pageSize
      badge: $badge
      category: $category
      search: $search
      excludeSlug: $excludeSlug
    ) {
      items {
        ${NEWS_CARD_FIELDS}
      }
      total
      page
      pageSize
      totalPages
      hasNextPage
      hasPrevPage
    }
  }
`;

const NEWS_POST_BY_SLUG_QUERY = `
  query NewsPost($slug: String!) {
    newsPost(slug: $slug) {
      ${NEWS_CARD_FIELDS}
      body
      prevPost {
        slug
        title
      }
      nextPost {
        slug
        title
      }
      relatedPosts {
        id
        slug
        title
        badge
        dateFormatted
        coverImage
        publishedAt
      }
    }
  }
`;

const NEWS_CATEGORIES_QUERY = `
  query NewsCategories {
    newsCategories
  }
`;

const JOB_POSTING_FIELDS = `
  id
  slug
  title
  department
  location
  employmentType
  workplaceType
  salaryRange
  summary
  description
  requirements
  benefits
  applyUrl
  applyEmail
  isActive
  featured
  publishedAt
  closingDate
  createdAt
  updatedAt
`;

const JOB_POSTINGS_QUERY = `
  query JobPostings(
    $employmentType: EmploymentType
    $department: String
    $search: String
    $page: Int
    $pageSize: Int
  ) {
    jobPostings(
      employmentType: $employmentType
      department: $department
      search: $search
      page: $page
      pageSize: $pageSize
    ) {
      items {
        ${JOB_POSTING_FIELDS}
      }
      total
      page
      pageSize
      totalPages
    }
  }
`;

const JOB_POSTING_BY_SLUG_QUERY = `
  query JobPosting($slug: String!) {
    jobPosting(slug: $slug) {
      ${JOB_POSTING_FIELDS}
    }
  }
`;

const JOB_DEPARTMENTS_QUERY = `
  query JobDepartments {
    jobDepartments
  }
`;

export async function fetchFeaturedNewsPost(): Promise<ApiResult<NewsEntry | null>> {
  try {
    const data = await gqlRequest<{ featuredNewsPost: GqlNewsPost | null }>(FEATURED_NEWS_QUERY);
    return {
      data: data.featuredNewsPost ? mapGqlPostToNewsEntry(data.featuredNewsPost) : null,
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<NewsEntry | null>(err);
  }
}

export interface FetchNewsPostsParams {
  page?: number;
  pageSize?: number;
  badge?: string;
  category?: string;
  search?: string;
  excludeSlug?: string;
}

export interface MappedPaginatedNewsPosts {
  items: NewsEntry[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export async function fetchNewsPosts(
  params: FetchNewsPostsParams = {}
): Promise<ApiResult<MappedPaginatedNewsPosts>> {
  try {
    const variables: Record<string, unknown> = {
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 6,
    };
    if (params.badge) variables.badge = params.badge;
    if (params.category) variables.category = params.category;
    if (params.search) variables.search = params.search;
    if (params.excludeSlug) variables.excludeSlug = params.excludeSlug;

    const data = await gqlRequest<{ newsPosts: PaginatedNewsPostsResult }>(
      NEWS_POSTS_QUERY,
      variables
    );

    return {
      data: {
        items: data.newsPosts.items.map(mapGqlPostToNewsEntry),
        total: data.newsPosts.total,
        page: data.newsPosts.page,
        pageSize: data.newsPosts.pageSize,
        totalPages: data.newsPosts.totalPages,
        hasNextPage: data.newsPosts.hasNextPage,
        hasPrevPage: data.newsPosts.hasPrevPage,
      },
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<MappedPaginatedNewsPosts>(err);
  }
}

export async function fetchNewsPostBySlug(slug: string): Promise<ApiResult<NewsEntry | null>> {
  try {
    const decodedSlug = safeDecodeSlug(slug);
    const data = await gqlRequest<{ newsPost: GqlNewsPost | null }>(
      NEWS_POST_BY_SLUG_QUERY,
      { slug: decodedSlug }
    );
    return {
      data: data.newsPost ? mapGqlPostToNewsEntry(data.newsPost) : null,
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<NewsEntry | null>(err);
  }
}

export async function fetchNewsCategories(): Promise<ApiResult<string[]>> {
  try {
    const data = await gqlRequest<{ newsCategories: string[] }>(NEWS_CATEGORIES_QUERY);
    return {
      data: data.newsCategories || [],
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<string[]>(err);
  }
}

export interface FetchJobPostingsParams {
  employmentType?: EmploymentType;
  department?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function fetchJobPostings(
  params: FetchJobPostingsParams = {}
): Promise<ApiResult<PaginatedJobPostingsResult>> {
  try {
    const variables: Record<string, unknown> = {
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 50,
    };
    if (params.employmentType) variables.employmentType = params.employmentType;
    if (params.department) variables.department = params.department;
    if (params.search) variables.search = params.search;

    const data = await gqlRequest<{ jobPostings: PaginatedJobPostingsResult }>(
      JOB_POSTINGS_QUERY,
      variables
    );
    return {
      data: data.jobPostings,
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<PaginatedJobPostingsResult>(err);
  }
}

export async function fetchJobPostingBySlug(
  slug: string
): Promise<ApiResult<JobPostingItem | null>> {
  try {
    const decodedSlug = safeDecodeSlug(slug);
    const data = await gqlRequest<{ jobPosting: JobPostingItem | null }>(
      JOB_POSTING_BY_SLUG_QUERY,
      { slug: decodedSlug }
    );
    return {
      data: data.jobPosting ?? null,
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<JobPostingItem | null>(err);
  }
}

export async function fetchJobDepartments(): Promise<ApiResult<string[]>> {
  try {
    const data = await gqlRequest<{ jobDepartments: string[] }>(JOB_DEPARTMENTS_QUERY);
    return {
      data: data.jobDepartments || [],
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<string[]>(err);
  }
}

const SUBMIT_CONTACT_FORM_MUTATION = `
  mutation SubmitContactForm($input: CreateContactSubmissionInput!) {
    submitContactForm(input: $input) {
      id
      name
      email
      phone
      company
      subject
      message
      source
      status
      createdAt
      updatedAt
    }
  }
`;

export async function submitContactForm(
  input: CreateContactSubmissionInput
): Promise<ContactSubmissionItem> {
  const cleanInput: CreateContactSubmissionInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    ...(input.phone?.trim() ? { phone: input.phone.trim() } : {}),
    ...(input.company?.trim() ? { company: input.company.trim() } : {}),
    ...(input.subject?.trim() ? { subject: input.subject.trim() } : {}),
    ...(input.source?.trim() ? { source: input.source.trim() } : {}),
  };

  const data = await gqlRequest<{ submitContactForm: ContactSubmissionItem }>(
    SUBMIT_CONTACT_FORM_MUTATION,
    { input: cleanInput }
  );
  return data.submitContactForm;
}

export interface UploadedResumeMetadata {
  url: string;
  publicId: string;
  fileName: string;
  mimeType: string;
  size: number;
}

export async function uploadResumeFile(file: File): Promise<UploadedResumeMetadata> {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await fetch(`${getApiBaseUrl()}/applications/upload-resume`, {
    method: 'POST',
    body: formData,
  });

  let payload: Partial<UploadedResumeMetadata> & { message?: string | string[] };
  try {
    payload = (await response.json()) as typeof payload;
  } catch {
    throw new Error(`Resume upload failed with HTTP ${response.status}.`);
  }

  if (!response.ok || !payload.url || !payload.fileName) {
    const msg = Array.isArray(payload.message)
      ? payload.message.join('; ')
      : payload.message || `Resume upload failed (HTTP ${response.status}).`;
    throw new Error(msg);
  }

  return {
    url: payload.url,
    publicId: payload.publicId ?? '',
    fileName: payload.fileName,
    mimeType: payload.mimeType ?? file.type ?? 'application/octet-stream',
    size: payload.size ?? file.size,
  };
}

const SUBMIT_JOB_APPLICATION_MUTATION = `
  mutation SubmitJobApplication($input: CreateJobApplicationInput!) {
    submitJobApplication(input: $input) {
      id
      jobId
      fullName
      email
      phone
      resumeUrl
      resumeFileName
      status
      createdAt
    }
  }
`;

export async function submitJobApplication(
  input: CreateJobApplicationInput
): Promise<JobApplicationItem> {
  const cleanInput: CreateJobApplicationInput = {
    jobId: input.jobId,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    resumeUrl: input.resumeUrl.trim(),
    resumeFileName: input.resumeFileName.trim(),
    ...(input.location?.trim() ? { location: input.location.trim() } : {}),
    ...(input.currentRole?.trim() ? { currentRole: input.currentRole.trim() } : {}),
    ...(input.yearsExperience?.trim()
      ? { yearsExperience: input.yearsExperience.trim() }
      : {}),
    ...(input.noticePeriod?.trim() ? { noticePeriod: input.noticePeriod.trim() } : {}),
    ...(input.linkedinUrl?.trim() ? { linkedinUrl: input.linkedinUrl.trim() } : {}),
    ...(input.portfolioUrl?.trim() ? { portfolioUrl: input.portfolioUrl.trim() } : {}),
    ...(input.coverLetter?.trim() ? { coverLetter: input.coverLetter.trim() } : {}),
    ...(input.resumePublicId?.trim() ? { resumePublicId: input.resumePublicId.trim() } : {}),
    ...(input.resumeMimeType?.trim() ? { resumeMimeType: input.resumeMimeType.trim() } : {}),
    ...(typeof input.resumeSize === 'number' && input.resumeSize > 0
      ? { resumeSize: input.resumeSize }
      : {}),
  };

  const data = await gqlRequest<{ submitJobApplication: JobApplicationItem }>(
    SUBMIT_JOB_APPLICATION_MUTATION,
    { input: cleanInput }
  );
  return data.submitJobApplication;
}

const TEAM_MEMBERS_QUERY = `
  query TeamMembers {
    teamMembers {
      id
      name
      role
      department
      bio
      highlights
      phone
      email
      linkedinUrl
      instagramUrl
      imageUrl
      displayOrder
      isActive
      createdAt
      updatedAt
    }
  }
`;

export async function fetchTeamMembers(): Promise<ApiResult<TeamMemberItem[]>> {
  try {
    const data = await gqlRequest<{ teamMembers: TeamMemberItem[] }>(TEAM_MEMBERS_QUERY);
    return {
      data: data.teamMembers || [],
      backendUnavailable: false,
    };
  } catch (err) {
    return toUnavailableResult<TeamMemberItem[]>(err);
  }
}
