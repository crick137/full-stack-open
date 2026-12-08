import { View, Image, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';
const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: theme.colors.white },
  topRow: { flexDirection: 'row' },
  avatar: { width: 48, height: 48, borderRadius: 4 },
  info: { flex: 1, marginLeft: 15 },
  language: { alignSelf: 'flex-start', backgroundColor: theme.colors.primary, color: theme.colors.white, paddingHorizontal: 6, paddingVertical: 4, borderRadius: 4, marginTop: 8 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 15 },
  stat: { alignItems: 'center' },
});
export const formatCount = (count) => (count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(count));
const RepositoryItem = ({ repository }) => (
  <View testID="repositoryItem" style={styles.container}>
    <View style={styles.topRow}>
      <Image style={styles.avatar} source={{ uri: repository.ownerAvatarUrl }} />
      <View style={styles.info}>
        <Text fontWeight="bold" fontSize="subheading">{repository.fullName}</Text>
        <Text color="textSecondary">{repository.description}</Text>
        <Text style={styles.language}>{repository.language}</Text>
      </View>
    </View>
    <View style={styles.statsRow}>
      <View style={styles.stat}><Text fontWeight="bold">{formatCount(repository.stargazersCount)}</Text><Text color="textSecondary">Stars</Text></View>
      <View style={styles.stat}><Text fontWeight="bold">{formatCount(repository.forksCount)}</Text><Text color="textSecondary">Forks</Text></View>
      <View style={styles.stat}><Text fontWeight="bold">{formatCount(repository.reviewCount)}</Text><Text color="textSecondary">Reviews</Text></View>
      <View style={styles.stat}><Text fontWeight="bold">{formatCount(repository.ratingAverage)}</Text><Text color="textSecondary">Rating</Text></View>
    </View>
  </View>
);
export default RepositoryItem;
