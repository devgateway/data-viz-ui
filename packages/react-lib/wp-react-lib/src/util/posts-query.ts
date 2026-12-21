export interface PostsQuery {
    type?: string;
    taxonomy?: string;
    categories?: string | number | Array<string | number>;
    before?: string | Date;
    after?: string | Date;
    perPage?: number;
    page?: number;
    fields?: string | string[];
    slug?: string;
    locale?: string;
    previewNonce?: string;
    previewId?: string | number;
    search?: string;
}

const normalize = (value: unknown): string | undefined => {
    if (value === undefined || value === null || value === '') return undefined;
    if (value instanceof Date) return String(value.getTime());
    return Array.isArray(value) ? value.join(',') : String(value);
};

/**
 * Stable string identifying the request inputs of a posts query. Array values
 * are compared by content, and unset values (undefined/null/'') are equivalent.
 */
export const postsQueryKey = (query: PostsQuery): string =>
    JSON.stringify([
        normalize(query.type ?? 'posts'),
        normalize(query.taxonomy),
        normalize(query.categories),
        normalize(query.before),
        normalize(query.after),
        normalize(query.perPage),
        normalize(query.page),
        normalize(query.fields),
        normalize(query.slug),
        normalize(query.locale),
        normalize(query.previewNonce),
        normalize(query.previewId),
        normalize(query.search)
    ]);
