import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { joinApiUrl } from './url'
import type { Category, CategoryValue, CategoryValueMetadata, CategoryValueSummary, DatasetDetail, DatasetResource, DatasetSearchResponse, FileVariable, LatestDatasetItem, Theme } from './types'

export const portalApi = createApi({
  reducerPath: 'portalApi',
  baseQuery: fetchBaseQuery({ baseUrl: '' }),
  tagTypes: ['DatasetDetail', 'DatasetResources', 'FileVariables', 'LatestDatasets', 'Themes', 'Categories', 'CategoryValues', 'CategoryValueSummary', 'CategoryValueMetadata', 'DatasetSearch'],
  endpoints: (builder) => ({
    // GET /datasets/latest
    getLatestDatasets: builder.query<LatestDatasetItem[], string>({
      query: (baseUrl) => joinApiUrl(baseUrl, '/datasets/latest'),
      providesTags: (_result, _error, baseUrl) => [{ type: 'LatestDatasets', id: baseUrl }],
    }),
    // GET /themes
    getThemes: builder.query<Theme[], string>({
      query: (baseUrl) => joinApiUrl(baseUrl, '/themes'),
      providesTags: (_result, _error, baseUrl) => [{ type: 'Themes', id: baseUrl }],
    }),
    // GET /datasets/{id} — full detail: doi, license, citation, files, metadata
    getDatasetDetail: builder.query<DatasetDetail, string>({
      query: (url) => url,
      providesTags: (_result, _error, url) => [{ type: 'DatasetDetail', id: url }],
    }),
    // GET /datasets/{id}/resources
    getDatasetResources: builder.query<DatasetResource[], string>({
      query: (url) => joinApiUrl(url, 'resources'),
      providesTags: (_result, _error, url) => [{ type: 'DatasetResources', id: url }],
    }),
    // GET /files/{id}/variables
    getFileVariables: builder.query<FileVariable[], string>({
      query: (url) => joinApiUrl(url, 'variables'),
      providesTags: (_result, _error, url) => [{ type: 'FileVariables', id: url }],
    }),
    // GET /categories
    getCategories: builder.query<Category[], string>({
      query: (baseUrl) => joinApiUrl(baseUrl, '/categories'),
      providesTags: (_result, _error, baseUrl) => [{ type: 'Categories', id: baseUrl }],
    }),
    // GET /categories/{id}/values
    getCategoryValues: builder.query<CategoryValue[], { baseUrl: string; categoryId: number; inUse?: boolean }>({
      query: ({ baseUrl, categoryId, inUse }) =>
        joinApiUrl(baseUrl, `/categories/${categoryId}/values${inUse ? '?inUse=true' : ''}`),
      providesTags: (_result, _error, { baseUrl, categoryId }) => [{ type: 'CategoryValues', id: `${baseUrl}/${categoryId}` }],
    }),
    // GET /category-values/{id}/summary
    getCategoryValueSummary: builder.query<CategoryValueSummary, { baseUrl: string; valueId: number }>({
      query: ({ baseUrl, valueId }) => joinApiUrl(baseUrl, `/category-values/${valueId}/summary`),
      providesTags: (_result, _error, { baseUrl, valueId }) => [{ type: 'CategoryValueSummary', id: `${baseUrl}/${valueId}` }],
    }),
    // GET /category-values/{id}/metadata
    getCategoryValueMetadata: builder.query<CategoryValueMetadata, { baseUrl: string; valueId: number }>({
      query: ({ baseUrl, valueId }) => joinApiUrl(baseUrl, `/category-values/${valueId}/metadata`),
      providesTags: (_result, _error, { baseUrl, valueId }) => [{ type: 'CategoryValueMetadata', id: `${baseUrl}/${valueId}` }],
    }),
    // GET /datasets/category-values/{id}/list
    getDatasetsByValueId: builder.query<LatestDatasetItem[], { baseUrl: string; valueId: number }>({
      query: ({ baseUrl, valueId }) => joinApiUrl(baseUrl, `/datasets/category-values/${valueId}/list`),
      providesTags: (_result, _error, { baseUrl, valueId }) => [{ type: 'LatestDatasets', id: `${baseUrl}/cv/${valueId}` }],
    }),
    // GET /datasets/search
    searchDatasets: builder.query<DatasetSearchResponse, { baseUrl: string; params: string }>({
      query: ({ baseUrl, params }) => {
        const url = joinApiUrl(baseUrl, '/datasets/search')
        return params ? `${url}?${params}` : url
      },
      providesTags: (_result, _error, { baseUrl, params }) => [{ type: 'DatasetSearch', id: `${baseUrl}?${params}` }],
    }),
  }),
})

export const {
  useGetLatestDatasetsQuery,
  useGetDatasetsByValueIdQuery,
  useGetThemesQuery,
  useGetDatasetDetailQuery,
  useGetDatasetResourcesQuery,
  useGetFileVariablesQuery,
  useGetCategoriesQuery,
  useGetCategoryValuesQuery,
  useGetCategoryValueSummaryQuery,
  useGetCategoryValueMetadataQuery,
  useSearchDatasetsQuery,
} = portalApi
