import { useEffect, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts } from '../reducers/actions';
import { PostContext } from '../providers/Context';
import { postsQueryKey } from '../util/posts-query';

interface UsePostsProps {
    type?: string;
    taxonomy?: string;
    categories?: string | string[];
    before?: string;
    perPage?: number;
    page?: number;
    fields?: string[];
    slug?: string;
    store?: string;
    locale?: string;
    previewNonce?: string;
    previewId?: string;
    search?: string;
    after?: string;
}

interface UsePostsReturn {
    posts: any[];
    meta: any;
    error: any;
    loading: boolean;
    locale: string;
    contextPosts?: any[];
    contextMeta?: any;
    contextLocale?: string | undefined;
}

export const usePosts = (props: UsePostsProps): UsePostsReturn => {
    // Check if used within PostProvider context
    const postContext = useContext(PostContext);

    if (!postContext) {
        throw new Error('usePosts must be used within a PostProvider. Make sure your component is wrapped with PostProvider.');
    }

    const {
        type = 'posts',
        taxonomy,
        categories,
        before,
        perPage,
        page,
        fields,
        slug,
        store = "posts",
        locale,
        previewNonce,
        previewId,
        search,
        after
    } = props;

    const dispatch = useDispatch() as any; // Type assertion to handle thunk actions

    const queryKey = postsQueryKey({
        type, taxonomy, categories, before, after, perPage, page, fields, slug,
        locale, previewNonce, previewId, search
    });

    // The provider's result can only be reused when it answers the same query
    // for the same bucket. A different query on the provider's bucket gets its
    // own bucket, so it neither returns the provider's data nor overwrites it
    // (which would flip the provider to loading and unmount this component).
    const isProviderStore = postContext.store === store;
    const sharesProviderResult = isProviderStore && postContext.queryKey === queryKey;
    const requestStore = isProviderStore && !sharesProviderResult ? `${store}#${queryKey}` : store;

    const meta = useSelector((state: any) => state.getIn(['wordpress', requestStore, 'meta']));
    const posts = useSelector((state: any) => state.getIn(['wordpress', requestStore, 'items']));
    const error = useSelector((state: any) => state.getIn(['wordpress', requestStore, 'error']));
    const loading = useSelector((state: any) => state.getIn(['wordpress', requestStore, 'loading']));

    useEffect(() => {
        if (sharesProviderResult) return;
        dispatch(getPosts({
            slug,
            type,
            taxonomy,
            categories,
            before,
            perPage,
            page,
            fields,
            store: requestStore,
            locale,
            previewNonce,
            previewId,
            search,
            after
        }));
        // queryKey covers every request input; requestStore covers the bucket.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [queryKey, requestStore, sharesProviderResult, dispatch]);

    return {
        posts: posts || [],
        meta,
        error,
        loading,
        locale: postContext.locale || '',
        contextPosts: postContext.posts || [],
        contextMeta: postContext.meta || {},
        contextLocale: postContext.locale || ''
    };
};

