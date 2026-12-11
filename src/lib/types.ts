import type { RichNode } from '@/lib/block-types';

export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type EmploymentType =
  | 'FULL_TIME'
  | 'PART_TIME'
  | 'CONTRACT'
  | 'FREELANCE'
  | 'INTERNSHIP';

export type ContactStatus = 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED';

export type ApplicationStatus =
  | 'NEW'
  | 'REVIEWING'
  | 'SHORTLISTED'
  | 'INTERVIEW'
  | 'REJECTED'
  | 'HIRED';

export interface ApplicationJobSummary {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
}

export interface JobApplicationItem {
  id: string;
  jobId: string;
  job?: ApplicationJobSummary | null;
  fullName: string;
  email: string;
  phone: string;
  location?: string | null;
  currentRole?: string | null;
  yearsExperience?: string | null;
  noticePeriod?: string | null;
  linkedinUrl?: string | null;
  portfolioUrl?: string | null;
  coverLetter?: string | null;
  resumeUrl: string;
  resumePublicId?: string | null;
  resumeFileName: string;
  resumeMimeType?: string | null;
  resumeSize?: number | null;
  status: ApplicationStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateJobApplicationInput {
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  location?: string;
  currentRole?: string;
  yearsExperience?: string;
  noticePeriod?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  coverLetter?: string;
  resumeUrl: string;
  resumePublicId?: string;
  resumeFileName: string;
  resumeMimeType?: string;
  resumeSize?: number;
}

export interface PaginatedJobApplicationsResult {
  items: JobApplicationItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ContactSubmissionItem {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  subject?: string | null;
  message: string;
  source: string;
  status: ContactStatus;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContactSubmissionInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  message: string;
  source?: string;
}

export interface PaginatedContactSubmissionsResult {
  items: ContactSubmissionItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface NewsAdjacentPost {
  slug: string;
  title: string;
}

export interface NewsSummaryPost {
  id: string;
  slug: string;
  title: string;
  badge: string;
  dateFormatted: string;
  coverImage?: string | null;
  publishedAt: string;
}

export interface GqlNewsPost {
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
  body?: RichNode[];
  publishedAt: string;
  dateFormatted: string;
  status: PostStatus;
  featured: boolean;
  relatedSlugs: string[];
  createdAt?: string;
  updatedAt?: string;
  prevPost?: NewsAdjacentPost | null;
  nextPost?: NewsAdjacentPost | null;
  relatedPosts?: NewsSummaryPost[];
}

export interface PaginatedNewsPostsResult {
  items: GqlNewsPost[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface JobPostingItem {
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
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedJobPostingsResult {
  items: JobPostingItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  department?: string | null;
  bio: string;
  highlights: string[];
  phone?: string | null;
  email?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  imageUrl: string;
  imagePublicId?: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResult<T> {
  data: T | null;
  backendUnavailable: boolean;
  error?: string;
}
