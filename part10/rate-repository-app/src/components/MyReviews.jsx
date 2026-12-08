import { FlatList, View, StyleSheet, Pressable, Alert } from 'react-native';
import { useNavigate } from 'react-router-native';
import useMyReviews from '../hooks/useMyReviews';
import useDeleteReview from '../hooks/useDeleteReview';
import ReviewItem from './ReviewItem';
import Text from './Text';
import theme from '../theme';
const styles = StyleSheet.create({
  separator: { height: 10, backgroundColor: theme.colors.mainBackground },
  actions: { flexDirection: 'row', backgroundColor: theme.colors.white, padding: 10 },
  button: { flex: 1, padding: 15, borderRadius: 4, alignItems: 'center', marginHorizontal: 5 },
  viewButton: { backgroundColor: theme.colors.primary },
  deleteButton: { backgroundColor: theme.colors.error },
});
const ItemSeparator = () => <View style={styles.separator} />;
const MyReviews = () => {
  const { me, refetch, loading } = useMyReviews();
  const [deleteReview] = useDeleteReview();
  const navigate = useNavigate();
  if (loading && !me) { return <Text>Loading...</Text>; }
  const reviews = me?.reviews ? me.reviews.edges.map((edge) => edge.node) : [];
  const handleDelete = (id) => { Alert.alert('Delete review', 'Are you sure you want to delete this review?', [{ text: 'Cancel' }, { text: 'Delete', onPress: async () => { await deleteReview(id); refetch(); } }]); };
  return (
    <FlatList data={reviews} ItemSeparatorComponent={ItemSeparator} keyExtractor={({ id }) => id} renderItem={({ item }) => (
      <View>
        <ReviewItem review={{ ...item, user: { ...item.user, username: item.repository.fullName } }} />
        <View style={styles.actions}>
          <Pressable onPress={() => navigate(`/${item.repositoryId}`)} style={[styles.button, styles.viewButton]}><Text color="white" fontWeight="bold">View repository</Text></Pressable>
          <Pressable onPress={() => handleDelete(item.id)} style={[styles.button, styles.deleteButton]}><Text color="white" fontWeight="bold">Delete review</Text></Pressable>
        </View>
      </View>
    )} />
  );
};
export default MyReviews;
