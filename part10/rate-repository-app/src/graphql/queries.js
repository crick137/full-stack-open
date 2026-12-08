import { gql } from '@apollo/client';
export const REPOSITORY_FIELDS = gql`
  fragment RepositoryFields on Repository {
    id fullName description language stargazersCount forksCount reviewCount ratingAverage ownerAvatarUrl url createdAt
  }
`;
export const REVIEW_FIELDS = gql`
  fragment ReviewFields on Review {
    id text rating createdAt user { id username } repository { id fullName } repositoryId
  }
`;
export const GET_REPOSITORIES = gql`
  query GetRepositories($orderBy: AllRepositoriesOrderBy, $orderDirection: OrderDirection, $searchKeyword: String, $first: Int, $after: String) {
    repositories(orderBy: $orderBy, orderDirection: $orderDirection, searchKeyword: $searchKeyword, first: $first, after: $after) {
      totalCount pageInfo { hasNextPage endCursor startCursor }
      edges { cursor node { ...RepositoryFields } }
    }
  }
  ${REPOSITORY_FIELDS}
`;
export const GET_REPOSITORY = gql`
  query GetRepository($id: ID!, $first: Int, $after: String) {
    repository(id: $id) {
      ...RepositoryFields
      reviews(first: $first, after: $after) {
        totalCount pageInfo { hasNextPage endCursor startCursor }
        edges { cursor node { ...ReviewFields } }
      }
    }
  }
  ${REPOSITORY_FIELDS}
  ${REVIEW_FIELDS}
`;
export const ME = gql`
  query Me($includeReviews: Boolean = false) {
    me { id username reviews @include(if: $includeReviews) { edges { node { ...ReviewFields } } } }
  }
  ${REVIEW_FIELDS}
`;
