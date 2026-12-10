import type { NewsEntry, RichNode } from '@/lib/block-types';
import { GraphQLError, gqlRequest } from '@/lib/graphql';
import type {
  ApiResult,
  EmploymentType,
  GqlNewsPost,
  JobPostingItem,
  PaginatedJobPostingsResult,
  PaginatedNewsPostsResult,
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
