import type { RichNode } from '@/lib/block-types';
import type {
  ApplicationStatus,
  ContactStatus,
  ContactSubmissionItem,
  JobApplicationItem,
  PaginatedContactSubmissionsResult,
  PaginatedJobApplicationsResult,
  TeamMemberItem,
} from '@/lib/types';

export type {
  ApplicationStatus,
  ContactStatus,
  ContactSubmissionItem,
  JobApplicationItem,
  PaginatedContactSubmissionsResult,
  PaginatedJobApplicationsResult,
  TeamMemberItem,
};

export const ADMIN_TOKEN_STORAGE_KEY = 'maxx_admin_token';

export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type EmploymentType =
  | 'FULL_TIME'
  | 'PART_TIME'
  | 'CONTRACT'
  | 'FREELANCE'
  | 'INTERNSHIP';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthPayload {
  accessToken: string;
  user: AdminUser;
}

export interface AdminNewsPost {
  id: string;
  slug: string;
  title: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  badge: string;
  category: string;
  tags: string[];
  author?: string | null;
  coverImage?: string | null;
  excerpt?: string | null;
  body: RichNode[];
  publishedAt: string;
  dateFormatted: string;
  status: PostStatus;
  featured: boolean;
  relatedSlugs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedAdminNewsPosts {
  items: AdminNewsPost[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface CreateNewsPostInput {
  title: string;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  badge?: string;
  category?: string;
  tags?: string[];
  author?: string;
  coverImage?: string;
  excerpt?: string;
  body: RichNode[];
  publishedAt?: string;
  dateFormatted?: string;
  status?: PostStatus;
  featured?: boolean;
  relatedSlugs?: string[];
}

export type UpdateNewsPostInput = {
  title?: string;
  slug?: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  badge?: string;
  category?: string;
  tags?: string[];
  author?: string | null;
  coverImage?: string | null;
  excerpt?: string | null;
  body?: RichNode[];
  publishedAt?: string;
  dateFormatted?: string | null;
  status?: PostStatus;
  featured?: boolean;
  relatedSlugs?: string[];
};

export interface AdminJobPosting {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  workplaceType: string;
  salaryRange?: string | null;
  summary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  applyUrl?: string | null;
  applyEmail?: string | null;
  isActive: boolean;
  featured: boolean;
  publishedAt: string;
  closingDate?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedAdminJobPostings {
  items: AdminJobPosting[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CreateJobPostingInput {
  title: string;
  slug?: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  workplaceType?: string;
  salaryRange?: string;
  summary: string;
  description: string;
  requirements?: string[];
  benefits?: string[];
  applyUrl?: string;
  applyEmail?: string;
  isActive?: boolean;
  featured?: boolean;
  publishedAt?: string;
  closingDate?: string;
}

export type UpdateJobPostingInput = {
  title?: string;
  slug?: string;
  department?: string;
  location?: string;
  employmentType?: EmploymentType;
  workplaceType?: string;
  salaryRange?: string | null;
  summary?: string;
  description?: string;
  requirements?: string[];
  benefits?: string[];
  applyUrl?: string | null;
  applyEmail?: string | null;
  isActive?: boolean;
  featured?: boolean;
  publishedAt?: string;
  closingDate?: string | null;
};

export type AdminTeamMember = TeamMemberItem & {
  createdAt: string;
  updatedAt: string;
};

export interface PaginatedAdminTeamMembers {
  items: AdminTeamMember[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CreateTeamMemberInput {
  name: string;
  role: string;
  department?: string;
  bio: string;
  highlights?: string[];
  phone?: string;
  email?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  imageUrl: string;
  imagePublicId?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export type UpdateTeamMemberInput = {
  name?: string;
  role?: string;
  department?: string | null;
  bio?: string;
  highlights?: string[];
  phone?: string | null;
  email?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  imageUrl?: string;
  imagePublicId?: string | null;
  displayOrder?: number;
  isActive?: boolean;
};

export class AdminApiError extends Error {
  public readonly statusCode?: number;
  public readonly isUnauthenticated: boolean;

  constructor(message: string, options?: { statusCode?: number; isUnauthenticated?: boolean }) {
    super(message);
    this.name = 'AdminApiError';
    this.statusCode = options?.statusCode;
    this.isUnauthenticated = Boolean(options?.isUnauthenticated);
  }
}

const DEFAULT_GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

function normalizeGraphqlEndpoint(raw?: string): string {
  const cleaned = (raw ?? '').trim().replace(/\/+$/, '');
  if (!cleaned) {
    return DEFAULT_GRAPHQL_ENDPOINT;
  }
  return cleaned.toLowerCase().endsWith('/graphql') ? cleaned : `${cleaned}/graphql`;
}

function getGraphqlEndpoint(): string {
  if (typeof window === 'undefined') {
    return normalizeGraphqlEndpoint(
      process.env.GRAPHQL_API_URL?.trim() || process.env.NEXT_PUBLIC_GRAPHQL_URL
    );
  }
  return normalizeGraphqlEndpoint(process.env.NEXT_PUBLIC_GRAPHQL_URL);
}

function getRestBaseUrl(): string {
  return getGraphqlEndpoint().replace(/\/graphql$/i, '');
}

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAdminToken(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function normalizeOptionalString(value?: string | null): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeNullableUpdateString(value?: string | null): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeCreateNewsInput(input: CreateNewsPostInput): CreateNewsPostInput {
  const normalized: CreateNewsPostInput = {
    ...input,
    title: input.title.trim(),
    slug: normalizeOptionalString(input.slug),
    metaTitle: normalizeOptionalString(input.metaTitle),
    metaDescription: normalizeOptionalString(input.metaDescription),
    badge: normalizeOptionalString(input.badge),
    category: normalizeOptionalString(input.category),
    author: normalizeOptionalString(input.author),
    coverImage: normalizeOptionalString(input.coverImage),
    excerpt: normalizeOptionalString(input.excerpt),
    publishedAt: normalizeOptionalString(input.publishedAt),
    dateFormatted: normalizeOptionalString(input.dateFormatted),
  };

  if (input.tags !== undefined) {
    normalized.tags = input.tags.map((t) => t.trim()).filter(Boolean);
  }
  if (input.relatedSlugs !== undefined) {
    normalized.relatedSlugs = input.relatedSlugs.map((s) => s.trim()).filter(Boolean);
  }

  return Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined)
  ) as CreateNewsPostInput;
}

function normalizeUpdateNewsInput(input: UpdateNewsPostInput): UpdateNewsPostInput {
  const normalized: UpdateNewsPostInput = {
    ...input,
    title: input.title !== undefined ? input.title.trim() : undefined,
    slug: normalizeOptionalString(input.slug),
    metaTitle: normalizeNullableUpdateString(input.metaTitle),
    metaDescription: normalizeNullableUpdateString(input.metaDescription),
    badge: normalizeOptionalString(input.badge),
    category: normalizeOptionalString(input.category),
    author: normalizeNullableUpdateString(input.author),
    coverImage: normalizeNullableUpdateString(input.coverImage),
    excerpt: normalizeNullableUpdateString(input.excerpt),
    publishedAt: normalizeOptionalString(input.publishedAt),
    dateFormatted: normalizeNullableUpdateString(input.dateFormatted),
  };

  if (input.tags !== undefined) {
    normalized.tags = input.tags.map((t) => t.trim()).filter(Boolean);
  }
  if (input.relatedSlugs !== undefined) {
    normalized.relatedSlugs = input.relatedSlugs.map((s) => s.trim()).filter(Boolean);
  }

  return Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined)
  ) as UpdateNewsPostInput;
}

function normalizeCreateJobInput(input: CreateJobPostingInput): CreateJobPostingInput {
  const normalized: CreateJobPostingInput = {
    ...input,
    title: input.title.trim(),
    slug: normalizeOptionalString(input.slug),
    department: input.department.trim(),
    location: input.location.trim(),
    workplaceType: normalizeOptionalString(input.workplaceType),
    salaryRange: normalizeOptionalString(input.salaryRange),
    summary: input.summary.trim(),
    description: input.description.trim(),
    applyUrl: normalizeOptionalString(input.applyUrl),
    applyEmail: normalizeOptionalString(input.applyEmail),
    publishedAt: normalizeOptionalString(input.publishedAt),
    closingDate: normalizeOptionalString(input.closingDate),
  };

  if (input.requirements !== undefined) {
    normalized.requirements = input.requirements.map((r) => r.trim()).filter(Boolean);
  }
  if (input.benefits !== undefined) {
    normalized.benefits = input.benefits.map((b) => b.trim()).filter(Boolean);
  }

  return Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined)
  ) as CreateJobPostingInput;
}

function normalizeUpdateJobInput(input: UpdateJobPostingInput): UpdateJobPostingInput {
  const normalized: UpdateJobPostingInput = {
    ...input,
    title: input.title !== undefined ? input.title.trim() : undefined,
    slug: normalizeOptionalString(input.slug),
    department: input.department !== undefined ? input.department.trim() : undefined,
    location: input.location !== undefined ? input.location.trim() : undefined,
    workplaceType: normalizeOptionalString(input.workplaceType),
    salaryRange: normalizeNullableUpdateString(input.salaryRange),
    summary: input.summary !== undefined ? input.summary.trim() : undefined,
    description: input.description !== undefined ? input.description.trim() : undefined,
    applyUrl: normalizeNullableUpdateString(input.applyUrl),
    applyEmail: normalizeNullableUpdateString(input.applyEmail),
    publishedAt: normalizeOptionalString(input.publishedAt),
    closingDate: normalizeNullableUpdateString(input.closingDate),
  };

  if (input.requirements !== undefined) {
    normalized.requirements = input.requirements.map((r) => r.trim()).filter(Boolean);
  }
  if (input.benefits !== undefined) {
    normalized.benefits = input.benefits.map((b) => b.trim()).filter(Boolean);
  }

  return Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined)
  ) as UpdateJobPostingInput;
}

interface GraphQLErrorItem {
  message?: string;
  extensions?: {
    code?: string;
    originalError?: {
      message?: string | string[];
      statusCode?: number;
    };
  };
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: GraphQLErrorItem[];
}

function extractErrorMessage(err: GraphQLErrorItem): string {
  const orig = err.extensions?.originalError?.message;
  if (Array.isArray(orig) && orig.length > 0) {
    return orig.join(', ');
  }
  if (typeof orig === 'string' && orig.trim().length > 0) {
    return orig;
  }
  return err.message || 'GraphQL request failed';
}

async function adminGqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
  options?: { token?: string | null; skipAuth?: boolean }
): Promise<T> {
  const token = options?.skipAuth ? null : (options?.token ?? getAdminToken());
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(getGraphqlEndpoint(), {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables }),
      cache: 'no-store',
    });
  } catch (err) {
    throw new AdminApiError(
      err instanceof Error ? `Network error: ${err.message}` : 'Unable to reach backend API.'
    );
  }

  let payload: GraphQLResponse<T> | null = null;
  try {
    payload = (await res.json()) as GraphQLResponse<T>;
  } catch {
    if (!res.ok) {
      throw new AdminApiError(`Request failed with HTTP ${res.status}`, {
        statusCode: res.status,
        isUnauthenticated: res.status === 401,
      });
    }
    throw new AdminApiError('Invalid JSON response from GraphQL server.');
  }

  if (payload.errors && payload.errors.length > 0) {
    const first = payload.errors[0];
    const code = first.extensions?.code;
    const origStatus = first.extensions?.originalError?.statusCode;
    const message = extractErrorMessage(first);
    const isUnauthenticated =
      res.status === 401 ||
      origStatus === 401 ||
      code === 'UNAUTHENTICATED' ||
      /unauthorized|unauthenticated/i.test(message);

    throw new AdminApiError(message, {
      statusCode: origStatus ?? res.status,
      isUnauthenticated,
    });
  }

  if (!res.ok || !payload.data) {
    throw new AdminApiError(`Request failed with HTTP ${res.status}`, {
      statusCode: res.status,
      isUnauthenticated: res.status === 401,
    });
  }

  return payload.data;
}

const NEWS_POST_FIELDS = `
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
  body
  publishedAt
  dateFormatted
  status
  featured
  relatedSlugs
  createdAt
  updatedAt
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

const CONTACT_SUBMISSION_FIELDS = `
  id
  name
  email
  phone
  company
  subject
  message
  source
  status
  notes
  createdAt
  updatedAt
`;

const JOB_APPLICATION_FIELDS = `
  id
  jobId
  job {
    id
    slug
    title
    department
    location
  }
  fullName
  email
  phone
  location
  currentRole
  yearsExperience
  noticePeriod
  linkedinUrl
  portfolioUrl
  coverLetter
  resumeUrl
  resumePublicId
  resumeFileName
  resumeMimeType
  resumeSize
  status
  notes
  createdAt
  updatedAt
`;

const TEAM_MEMBER_FIELDS = `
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
  imagePublicId
  displayOrder
  isActive
  createdAt
  updatedAt
`;

export async function adminLogin(email: string, password: string): Promise<AuthPayload> {
  const data = await adminGqlRequest<{ login: AuthPayload }>(
    `
      mutation AdminLogin($input: LoginInput!) {
        login(input: $input) {
          accessToken
          user {
            id
            email
            name
            role
          }
        }
      }
    `,
    { input: { email: email.trim(), password } },
    { skipAuth: true }
  );

  setAdminToken(data.login.accessToken);
  return data.login;
}

export async function fetchMe(token?: string): Promise<AdminUser> {
  const data = await adminGqlRequest<{ me: AdminUser }>(
    `
      query AdminMe {
        me {
          id
          email
          name
          role
        }
      }
    `,
    undefined,
    { token }
  );
  return data.me;
}

export async function fetchAdminNewsPosts(params?: {
  page?: number;
  pageSize?: number;
  status?: PostStatus;
  search?: string;
}): Promise<PaginatedAdminNewsPosts> {
  const data = await adminGqlRequest<{ adminNewsPosts: PaginatedAdminNewsPosts }>(
    `
      query AdminNewsPosts($page: Int, $pageSize: Int, $status: PostStatus, $search: String) {
        adminNewsPosts(page: $page, pageSize: $pageSize, status: $status, search: $search) {
          items {
            ${NEWS_POST_FIELDS}
          }
          total
          page
          pageSize
          totalPages
          hasNextPage
          hasPrevPage
        }
      }
    `,
    {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 20,
      status: params?.status,
      search: normalizeOptionalString(params?.search),
    }
  );
  return data.adminNewsPosts;
}

export async function fetchAdminNewsPost(id: string): Promise<AdminNewsPost | null> {
  const data = await adminGqlRequest<{ adminNewsPost: AdminNewsPost | null }>(
    `
      query AdminNewsPost($id: ID!) {
        adminNewsPost(id: $id) {
          ${NEWS_POST_FIELDS}
        }
      }
    `,
    { id }
  );
  return data.adminNewsPost;
}

export async function createNewsPost(input: CreateNewsPostInput): Promise<AdminNewsPost> {
  const data = await adminGqlRequest<{ createNewsPost: AdminNewsPost }>(
    `
      mutation CreateNewsPost($input: CreateNewsPostInput!) {
        createNewsPost(input: $input) {
          ${NEWS_POST_FIELDS}
        }
      }
    `,
    { input: normalizeCreateNewsInput(input) }
  );
  return data.createNewsPost;
}

export async function updateNewsPost(
  id: string,
  input: UpdateNewsPostInput
): Promise<AdminNewsPost> {
  const data = await adminGqlRequest<{ updateNewsPost: AdminNewsPost }>(
    `
      mutation UpdateNewsPost($id: ID!, $input: UpdateNewsPostInput!) {
        updateNewsPost(id: $id, input: $input) {
          ${NEWS_POST_FIELDS}
        }
      }
    `,
    { id, input: normalizeUpdateNewsInput(input) }
  );
  return data.updateNewsPost;
}

export async function deleteNewsPost(id: string): Promise<boolean> {
  const data = await adminGqlRequest<{ deleteNewsPost: boolean }>(
    `
      mutation DeleteNewsPost($id: ID!) {
        deleteNewsPost(id: $id)
      }
    `,
    { id }
  );
  return data.deleteNewsPost;
}

export async function fetchAdminJobPostings(params?: {
  page?: number;
  pageSize?: number;
  isActive?: boolean;
  search?: string;
}): Promise<PaginatedAdminJobPostings> {
  const data = await adminGqlRequest<{ adminJobPostings: PaginatedAdminJobPostings }>(
    `
      query AdminJobPostings($page: Int, $pageSize: Int, $isActive: Boolean, $search: String) {
        adminJobPostings(page: $page, pageSize: $pageSize, isActive: $isActive, search: $search) {
          items {
            ${JOB_POSTING_FIELDS}
          }
          total
          page
          pageSize
          totalPages
        }
      }
    `,
    {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 50,
      isActive: params?.isActive,
      search: normalizeOptionalString(params?.search),
    }
  );
  return data.adminJobPostings;
}

export async function fetchAdminJobPosting(id: string): Promise<AdminJobPosting | null> {
  const data = await adminGqlRequest<{ adminJobPosting: AdminJobPosting | null }>(
    `
      query AdminJobPosting($id: ID!) {
        adminJobPosting(id: $id) {
          ${JOB_POSTING_FIELDS}
        }
      }
    `,
    { id }
  );
  return data.adminJobPosting;
}

export async function createJobPosting(input: CreateJobPostingInput): Promise<AdminJobPosting> {
  const data = await adminGqlRequest<{ createJobPosting: AdminJobPosting }>(
    `
      mutation CreateJobPosting($input: CreateJobPostingInput!) {
        createJobPosting(input: $input) {
          ${JOB_POSTING_FIELDS}
        }
      }
    `,
    { input: normalizeCreateJobInput(input) }
  );
  return data.createJobPosting;
}

export async function updateJobPosting(
  id: string,
  input: UpdateJobPostingInput
): Promise<AdminJobPosting> {
  const data = await adminGqlRequest<{ updateJobPosting: AdminJobPosting }>(
    `
      mutation UpdateJobPosting($id: ID!, $input: UpdateJobPostingInput!) {
        updateJobPosting(id: $id, input: $input) {
          ${JOB_POSTING_FIELDS}
        }
      }
    `,
    { id, input: normalizeUpdateJobInput(input) }
  );
  return data.updateJobPosting;
}

export async function deleteJobPosting(id: string): Promise<boolean> {
  const data = await adminGqlRequest<{ deleteJobPosting: boolean }>(
    `
      mutation DeleteJobPosting($id: ID!) {
        deleteJobPosting(id: $id)
      }
    `,
    { id }
  );
  return data.deleteJobPosting;
}

export async function fetchAdminContactSubmissions(params?: {
  page?: number;
  pageSize?: number;
  status?: ContactStatus;
  search?: string;
}): Promise<PaginatedContactSubmissionsResult> {
  const data = await adminGqlRequest<{
    adminContactSubmissions: PaginatedContactSubmissionsResult;
  }>(
    `
      query AdminContactSubmissions($page: Int, $pageSize: Int, $status: ContactStatus, $search: String) {
        adminContactSubmissions(page: $page, pageSize: $pageSize, status: $status, search: $search) {
          items {
            ${CONTACT_SUBMISSION_FIELDS}
          }
          total
          page
          pageSize
          totalPages
        }
      }
    `,
    {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 25,
      status: params?.status,
      search: normalizeOptionalString(params?.search),
    }
  );
  return data.adminContactSubmissions;
}

export async function updateContactSubmission(
  id: string,
  input: { status?: ContactStatus; notes?: string | null }
): Promise<ContactSubmissionItem> {
  const data = await adminGqlRequest<{ updateContactSubmission: ContactSubmissionItem }>(
    `
      mutation UpdateContactSubmission($id: ID!, $input: UpdateContactSubmissionInput!) {
        updateContactSubmission(id: $id, input: $input) {
          ${CONTACT_SUBMISSION_FIELDS}
        }
      }
    `,
    {
      id,
      input: {
        ...(input.status !== undefined ? { status: input.status } : {}),
        ...(input.notes !== undefined
          ? { notes: input.notes === null ? null : input.notes.trim() || null }
          : {}),
      },
    }
  );
  return data.updateContactSubmission;
}

export async function deleteContactSubmission(id: string): Promise<boolean> {
  const data = await adminGqlRequest<{ deleteContactSubmission: boolean }>(
    `
      mutation DeleteContactSubmission($id: ID!) {
        deleteContactSubmission(id: $id)
      }
    `,
    { id }
  );
  return data.deleteContactSubmission;
}

export async function fetchAdminJobApplications(params?: {
  page?: number;
  pageSize?: number;
  jobId?: string;
  status?: ApplicationStatus;
  search?: string;
}): Promise<PaginatedJobApplicationsResult> {
  const data = await adminGqlRequest<{
    adminJobApplications: PaginatedJobApplicationsResult;
  }>(
    `
      query AdminJobApplications(
        $page: Int
        $pageSize: Int
        $jobId: String
        $status: ApplicationStatus
        $search: String
      ) {
        adminJobApplications(
          page: $page
          pageSize: $pageSize
          jobId: $jobId
          status: $status
          search: $search
        ) {
          items {
            ${JOB_APPLICATION_FIELDS}
          }
          total
          page
          pageSize
          totalPages
        }
      }
    `,
    {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 25,
      jobId: normalizeOptionalString(params?.jobId),
      status: params?.status,
      search: normalizeOptionalString(params?.search),
    }
  );
  return data.adminJobApplications;
}

export async function updateJobApplication(
  id: string,
  input: { status?: ApplicationStatus; notes?: string | null }
): Promise<JobApplicationItem> {
  const data = await adminGqlRequest<{ updateJobApplication: JobApplicationItem }>(
    `
      mutation UpdateJobApplication($id: ID!, $input: UpdateJobApplicationInput!) {
        updateJobApplication(id: $id, input: $input) {
          ${JOB_APPLICATION_FIELDS}
        }
      }
    `,
    {
      id,
      input: {
        ...(input.status !== undefined ? { status: input.status } : {}),
        ...(input.notes !== undefined
          ? { notes: input.notes === null ? null : input.notes.trim() || null }
          : {}),
      },
    }
  );
  return data.updateJobApplication;
}

export async function deleteJobApplication(id: string): Promise<boolean> {
  const data = await adminGqlRequest<{ deleteJobApplication: boolean }>(
    `
      mutation DeleteJobApplication($id: ID!) {
        deleteJobApplication(id: $id)
      }
    `,
    { id }
  );
  return data.deleteJobApplication;
}

export async function downloadApplicationResume(
  applicationId: string,
  fileName: string,
  mode: 'preview' | 'download' = 'download'
): Promise<void> {
  const token = getAdminToken();
  if (!token) {
    throw new AdminApiError('Not authenticated. Please sign in again.', {
      statusCode: 401,
      isUnauthenticated: true,
    });
  }

  const endpoint = `${getRestBaseUrl()}/applications/${encodeURIComponent(applicationId)}/resume?download=${mode === 'download' ? '1' : '0'}`;
  const res = await fetch(endpoint, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    throw new AdminApiError('Session expired. Please sign in again.', {
      statusCode: 401,
      isUnauthenticated: true,
    });
  }

  if (!res.ok) {
    let message = `Unable to fetch resume (HTTP ${res.status}).`;
    try {
      const json = (await res.json()) as { message?: string | string[] };
      if (json.message) {
        message = Array.isArray(json.message) ? json.message.join('; ') : json.message;
      }
    } catch {
      // Ignore non-JSON body
    }
    throw new AdminApiError(message, { statusCode: res.status });
  }

  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);

  if (mode === 'preview') {
    window.open(objectUrl, '_blank', 'noopener,noreferrer');
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    return;
  }

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = fileName || 'resume';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000);
}

export interface UploadedCoverImageResult {
  url: string;
  publicId: string;
  fileName: string;
  mimeType: string;
  size: number;
}

async function uploadAdminImage(path: string, file: File): Promise<UploadedCoverImageResult> {
  const token = getAdminToken();
  if (!token) {
    throw new AdminApiError('Not authenticated. Please sign in again.', {
      statusCode: 401,
      isUnauthenticated: true,
    });
  }

  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${getRestBaseUrl()}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (res.status === 401) {
    throw new AdminApiError('Session expired. Please sign in again.', {
      statusCode: 401,
      isUnauthenticated: true,
    });
  }

  let payload: Partial<UploadedCoverImageResult> & { message?: string | string[] };
  try {
    payload = (await res.json()) as typeof payload;
  } catch {
    throw new AdminApiError(`Image upload failed with HTTP ${res.status}.`, {
      statusCode: res.status,
    });
  }

  if (!res.ok || !payload.url) {
    const msg = Array.isArray(payload.message)
      ? payload.message.join('; ')
      : payload.message || `Image upload failed (HTTP ${res.status}).`;
    throw new AdminApiError(msg, { statusCode: res.status });
  }

  return {
    url: payload.url,
    publicId: payload.publicId ?? '',
    fileName: payload.fileName ?? file.name,
    mimeType: payload.mimeType ?? file.type,
    size: payload.size ?? file.size,
  };
}

export async function uploadNewsCoverImage(file: File): Promise<UploadedCoverImageResult> {
  return uploadAdminImage('/news/upload-image', file);
}

export async function uploadTeamMemberImage(file: File): Promise<UploadedCoverImageResult> {
  return uploadAdminImage('/team/upload-image', file);
}

export async function fetchAdminTeamMembers(params?: {
  page?: number;
  pageSize?: number;
  isActive?: boolean;
  search?: string;
}): Promise<PaginatedAdminTeamMembers> {
  const data = await adminGqlRequest<{ adminTeamMembers: PaginatedAdminTeamMembers }>(
    `
      query AdminTeamMembers($page: Int, $pageSize: Int, $isActive: Boolean, $search: String) {
        adminTeamMembers(page: $page, pageSize: $pageSize, isActive: $isActive, search: $search) {
          items {
            ${TEAM_MEMBER_FIELDS}
          }
          total
          page
          pageSize
          totalPages
        }
      }
    `,
    {
      page: params?.page ?? 1,
      pageSize: params?.pageSize ?? 50,
      isActive: params?.isActive,
      search: normalizeOptionalString(params?.search),
    }
  );
  return data.adminTeamMembers;
}

export async function fetchAdminTeamMember(id: string): Promise<AdminTeamMember | null> {
  const data = await adminGqlRequest<{ adminTeamMember: AdminTeamMember | null }>(
    `
      query AdminTeamMember($id: ID!) {
        adminTeamMember(id: $id) {
          ${TEAM_MEMBER_FIELDS}
        }
      }
    `,
    { id }
  );
  return data.adminTeamMember;
}

export async function createTeamMember(input: CreateTeamMemberInput): Promise<AdminTeamMember> {
  const cleanInput: CreateTeamMemberInput = {
    name: input.name.trim(),
    role: input.role.trim(),
    bio: input.bio.trim(),
    imageUrl: input.imageUrl.trim(),
    displayOrder: input.displayOrder ?? 0,
    isActive: input.isActive ?? true,
    ...(normalizeOptionalString(input.department)
      ? { department: normalizeOptionalString(input.department) }
      : {}),
    ...(input.highlights && input.highlights.length > 0
      ? { highlights: input.highlights.map((h) => h.trim()).filter(Boolean) }
      : {}),
    ...(normalizeOptionalString(input.phone)
      ? { phone: normalizeOptionalString(input.phone) }
      : {}),
    ...(normalizeOptionalString(input.email)
      ? { email: normalizeOptionalString(input.email) }
      : {}),
    ...(normalizeOptionalString(input.linkedinUrl)
      ? { linkedinUrl: normalizeOptionalString(input.linkedinUrl) }
      : {}),
    ...(normalizeOptionalString(input.instagramUrl)
      ? { instagramUrl: normalizeOptionalString(input.instagramUrl) }
      : {}),
    ...(normalizeOptionalString(input.imagePublicId)
      ? { imagePublicId: normalizeOptionalString(input.imagePublicId) }
      : {}),
  };

  const data = await adminGqlRequest<{ createTeamMember: AdminTeamMember }>(
    `
      mutation CreateTeamMember($input: CreateTeamMemberInput!) {
        createTeamMember(input: $input) {
          ${TEAM_MEMBER_FIELDS}
        }
      }
    `,
    { input: cleanInput }
  );
  return data.createTeamMember;
}

export async function updateTeamMember(
  id: string,
  input: UpdateTeamMemberInput
): Promise<AdminTeamMember> {
  const cleanInput: UpdateTeamMemberInput = {
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.role !== undefined ? { role: input.role.trim() } : {}),
    ...(input.department !== undefined
      ? { department: normalizeNullableUpdateString(input.department) ?? null }
      : {}),
    ...(input.bio !== undefined ? { bio: input.bio.trim() } : {}),
    ...(input.highlights !== undefined
      ? { highlights: input.highlights.map((h) => h.trim()).filter(Boolean) }
      : {}),
    ...(input.phone !== undefined
      ? { phone: normalizeNullableUpdateString(input.phone) ?? null }
      : {}),
    ...(input.email !== undefined
      ? { email: normalizeNullableUpdateString(input.email) ?? null }
      : {}),
    ...(input.linkedinUrl !== undefined
      ? { linkedinUrl: normalizeNullableUpdateString(input.linkedinUrl) ?? null }
      : {}),
    ...(input.instagramUrl !== undefined
      ? { instagramUrl: normalizeNullableUpdateString(input.instagramUrl) ?? null }
      : {}),
    ...(input.imageUrl !== undefined ? { imageUrl: input.imageUrl.trim() } : {}),
    ...(input.imagePublicId !== undefined
      ? { imagePublicId: normalizeNullableUpdateString(input.imagePublicId) ?? null }
      : {}),
    ...(typeof input.displayOrder === 'number'
      ? { displayOrder: input.displayOrder }
      : {}),
    ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
  };

  const data = await adminGqlRequest<{ updateTeamMember: AdminTeamMember }>(
    `
      mutation UpdateTeamMember($id: ID!, $input: UpdateTeamMemberInput!) {
        updateTeamMember(id: $id, input: $input) {
          ${TEAM_MEMBER_FIELDS}
        }
      }
    `,
    { id, input: cleanInput }
  );
  return data.updateTeamMember;
}

export async function deleteTeamMember(id: string): Promise<boolean> {
  const data = await adminGqlRequest<{ deleteTeamMember: boolean }>(
    `
      mutation DeleteTeamMember($id: ID!) {
        deleteTeamMember(id: $id)
      }
    `,
    { id }
  );
  return data.deleteTeamMember;
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function refreshScrollTrigger(): void {
  if (typeof window === 'undefined') return;
  void import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
    ScrollTrigger.refresh();
  });
}
