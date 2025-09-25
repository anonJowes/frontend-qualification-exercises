export const GET_MEMBERS = `
  query ($first: Int, $after: Cursor, $filter: MemberFilterInput) {
    members(first: $first, after: $after, filter: $filter) {
      edges {
        node {
          id
          ... on Member {
            name
            verificationStatus
            emailAddress
            mobileNumber
            domain
            dateTimeCreated
            dateTimeLastActive
            status
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const SEARCH_MEMBERS_BY_NAME = `
  query ($search: String!) {
    membersByName(search: $search, first: 20) {
      id
      name
      emailAddress
      mobileNumber
    }
  }
`;
