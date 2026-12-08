import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import useRepositories from '../hooks/useRepositories';
import useDebounce from '../hooks/useDebounce';
import RepositoryListContainer from './RepositoryListContainer';
import TextInput from './TextInput';
const styles = StyleSheet.create({ header: { padding: 10 } });
const RepositoryList = () => {
  const [order, setOrder] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const debouncedSearchKeyword = useDebounce(searchKeyword, 500);
  const orderVariables = { latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' }, highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' }, lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' } }[order];
  const { repositories, fetchMore } = useRepositories({ ...orderVariables, searchKeyword: debouncedSearchKeyword, first: 8 });
  return (
    <RepositoryListContainer repositories={repositories} onEndReached={fetchMore} ListHeaderComponent={(
      <View style={styles.header}>
        <TextInput placeholder="Search repositories" value={searchKeyword} onChangeText={setSearchKeyword} />
        <Picker selectedValue={order} onValueChange={(value) => setOrder(value)}>
          <Picker.Item label="Latest repositories" value="latest" />
          <Picker.Item label="Highest rated repositories" value="highest" />
          <Picker.Item label="Lowest rated repositories" value="lowest" />
        </Picker>
      </View>
    )} />
  );
};
export default RepositoryList;
