import { useQuery } from '@apollo/client';
import { ME } from '../graphql/queries';
const useMyReviews = () => {
  const { data, loading, refetch, ...result } = useQuery(ME, { variables: { includeReviews: true }, fetchPolicy: 'cache-and-network' });
  return { me: data?.me, loading, refetch, ...result };
};
export default useMyReviews;
