export interface GraphQLErrorDetail {
  message: string;
  extensions?: Record<string, unknown>;
}

export class GraphQLError extends Error {
  readonly statusCode?: number;
  readonly isNetworkError: boolean;
  readonly graphQLErrors?: GraphQLErrorDetail[];

  constructor(
    message: string,
    options?: {
      statusCode?: number;
      isNetworkError?: boolean;
      graphQLErrors?: GraphQLErrorDetail[];
      cause?: unknown;
    }
  ) {
    super(message, options?.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = 'GraphQLError';
    this.statusCode = options?.statusCode;
    this.isNetworkError = Boolean(options?.isNetworkError);
    this.graphQLErrors = options?.graphQLErrors;
  }
}

const DEFAULT_GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

function normalizeGraphQLEndpoint(raw?: string): string {
  const cleaned = (raw ?? '').trim().replace(/\/+$/, '');
  if (!cleaned) {
    return DEFAULT_GRAPHQL_ENDPOINT;
  }
  return cleaned.toLowerCase().endsWith('/graphql') ? cleaned : `${cleaned}/graphql`;
}

export function getGraphQLEndpoint(): string {
  if (typeof window === 'undefined') {
    return normalizeGraphQLEndpoint(
      process.env.GRAPHQL_API_URL?.trim() || process.env.NEXT_PUBLIC_GRAPHQL_URL
    );
  }
  return normalizeGraphQLEndpoint(process.env.NEXT_PUBLIC_GRAPHQL_URL);
}

export function getApiBaseUrl(): string {
  return getGraphQLEndpoint().replace(/\/graphql$/i, '');
}

export interface GraphQLRequestOptions {
  token?: string;
  cache?: RequestCache;
}

export async function gqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
  options?: GraphQLRequestOptions
): Promise<T> {
  const endpoint = getGraphQLEndpoint();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options?.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query, variables }),
      cache: options?.cache ?? 'no-store',
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach the GraphQL backend service.';
    throw new GraphQLError(message, {
      isNetworkError: true,
      cause: err,
    });
  }

  let payload: { data?: T; errors?: GraphQLErrorDetail[] } | null = null;
  try {
    payload = (await response.json()) as { data?: T; errors?: GraphQLErrorDetail[] };
  } catch {
    if (!response.ok) {
      throw new GraphQLError(`GraphQL HTTP error ${response.status}`, {
        statusCode: response.status,
        isNetworkError: response.status >= 500,
      });
    }
    throw new GraphQLError('Invalid JSON received from GraphQL endpoint', {
      statusCode: response.status,
      isNetworkError: true,
    });
  }

  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    const message = payload.errors.map((e) => e.message).join('; ');
    throw new GraphQLError(message || 'GraphQL request failed', {
      statusCode: response.status,
      graphQLErrors: payload.errors,
      isNetworkError: false,
    });
  }

  if (!response.ok) {
    throw new GraphQLError(`GraphQL HTTP error ${response.status}`, {
      statusCode: response.status,
      isNetworkError: response.status >= 500,
    });
  }

  if (!payload || payload.data === undefined || payload.data === null) {
    throw new GraphQLError('GraphQL response did not contain data', {
      statusCode: response.status,
      isNetworkError: false,
    });
  }

  return payload.data;
}
