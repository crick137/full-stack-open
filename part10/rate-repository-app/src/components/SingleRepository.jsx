import { FlatList, View, StyleSheet, Pressable, Linking } from 'react-native';
import { useParams } from 'react-router-native';
import useSingleRepository from '../hooks/useSingleRepository';
import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import Text from './Text';
import theme from '../theme';
const styles = StyleSheet.create({
  separator: { height: 10, backgroundColor: theme.colors.mainBackground },
  button: { backgroundColor: theme.colors.primary, padding: 15, borderRadius: 4, alignItems: 'center', margin: 15 },
});
const ItemSeparator = () => <View style={styles.separator} />;
const SingleRepository = () => {
  const { id } = useParams();
  const { repository, fetchMore, loading } = useSingleRepository({ id, first: 5 });
  if (loading && !repository) { return <Text>Loading...</Text>; }
  if (!repository) { return <Text>Repository not found</Text>; }
  const reviews = repository.reviews ? repository.reviews.edges.map((edge) => edge.node) : [];
  return (
    <FlatList data={reviews} ItemSeparatorComponent={ItemSeparator} onEndReached={fetchMore} onEndReachedThreshold={0.5} keyExtractor={({ id }) => id} ListHeaderComponent={(
      <View>
        <RepositoryItem repository={repository} />
        <Pressable onPress={() => Linking.openURL(repository.url)} style={styles.button}><Text color="white" fontWeight="bold">Open in GitHub</Text></Pressable>
        <View style={styles.separator} />
      </View>
    )} renderItem={({ item }) => <ReviewItem review={item} />} />
  );
};
export default SingleRepository;
