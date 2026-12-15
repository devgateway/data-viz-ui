import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getPosts } from '../reducers/actions'
import { PostContext } from './Context'
import { Container, Loader, Segment } from "semantic-ui-react"
import LocalizedProvider from "./LocalizedProvider"

const PostProvider = (props) => {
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
        after,
        children
    } = props;

    const dispatch = useDispatch();

    const meta = useSelector(state => state.getIn(['wordpress', store, 'meta']));
    const posts = useSelector(state => state.getIn(['wordpress', store, 'items']));
    const error = useSelector(state => state.getIn(['wordpress', store, 'error']));
    const loading = useSelector(state => state.getIn(['wordpress', store, 'loading']));

    const categoriesKey = Array.isArray(categories) ? categories.join(',') : categories;
    const fieldsKey = Array.isArray(fields) ? fields.join(',') : fields;

    useEffect(() => {
        dispatch(getPosts({
            slug,
            type,
            taxonomy,
            categories,
            before,
            perPage,
            page,
            fields,
            store,
            locale,
            previewNonce,
            previewId,
            search,
            after
        }));
    }, [type, categoriesKey, locale, slug, taxonomy, page, perPage, search, before instanceof Date ? before.getTime() : before, after instanceof Date ? after.getTime() : after, fieldsKey, previewId, previewNonce, store]);

    if (error) {
        return (
            <Segment color={"red"}>
                <h1>500</h1>
                <p>The service is not available please try again in a few minutes</p>
            </Segment>
        );
    } else if (loading) {
        return (
            <Container>
                <Loader active inline="centered">Loading</Loader>
            </Container>
        );
    } else if (posts && posts.length > 0) {
        return <PostContext.Provider value={{ posts, locale, meta, store }}>{children}</PostContext.Provider>;
    } else {
        return (
            <Container>
                <Segment color={"red"}>
                    <p>No entries found</p>
                </Segment>
            </Container>
        );
    }
};

export default LocalizedProvider(PostProvider);
