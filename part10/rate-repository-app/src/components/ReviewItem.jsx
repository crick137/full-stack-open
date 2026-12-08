import { View, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';
const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 15, backgroundColor: theme.colors.white },
  ratingCircle: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 15 },
});
const formatDate = (dateString) => { const d = new Date(dateString); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`; };
const ReviewItem = ({ review }) => (
  <View testID="reviewItem" style={styles.container}>
    <View style={styles.ratingCircle}><Text color="primary" fontWeight="bold" fontSize="subheading">{review.rating}</Text></View>
    <View style={styles.info}>
      <Text fontWeight="bold">{review.user.username}</Text>
      <Text color="textSecondary">{formatDate(review.createdAt)}</Text>
      <Text>{review.text}</Text>
    </View>
  </View>
);
export default ReviewItem;
