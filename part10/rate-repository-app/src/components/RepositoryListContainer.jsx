import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import RepositoryItem from './RepositoryItem';
import theme from '../theme';
const styles = StyleSheet.create({ separator: { height: 10, backgroundColor: theme.colors.mainBackground } });
const ItemSeparator = () => <View style={styles.separator} />;
const RepositoryListContainer = ({ repositories, onEndReached, ListHeaderComponent }) => {
  const navigate = useNavigate();
  const repositoryNodes = repositories ? repositories.edges.map((edge) => edge.node) : [];
  return (
    <FlatList data={repositoryNodes} ItemSeparatorComponent={ItemSeparator} ListHeaderComponent={ListHeaderComponent} onEndReached={onEndReached} onEndReachedThreshold={0.5} keyExtractor={({ id }) => id} renderItem={({ item }) => (<Pressable onPress={() => navigate(`/${item.id}`)}><RepositoryItem repository={item} /></Pressable>)} />
  );
};
export default RepositoryListContainer;
