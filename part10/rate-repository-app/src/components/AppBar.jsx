import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Link, useNavigate } from 'react-router-native';
import { useQuery, useApolloClient } from '@apollo/client';
import Constants from 'expo-constants';
import Text from './Text';
import theme from '../theme';
import { ME } from '../graphql/queries';
import { useAuthStorage } from '../contexts/AuthStorageContext';
const styles = StyleSheet.create({
  container: { paddingTop: Constants.statusBarHeight, backgroundColor: theme.colors.appBarBackground },
  scroll: { flexDirection: 'row' },
  tab: { padding: 15 },
});
const AppBarTab = ({ children, to, onPress }) => {
  if (to) { return (<Link to={to} component={Pressable} style={styles.tab}><Text color="white" fontWeight="bold" fontSize="subheading">{children}</Text></Link>); }
  return (<Pressable onPress={onPress} style={styles.tab}><Text color="white" fontWeight="bold" fontSize="subheading">{children}</Text></Pressable>);
};
const AppBar = () => {
  const { data } = useQuery(ME);
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();
  const navigate = useNavigate();
  const signedIn = Boolean(data?.me);
  const signOut = async () => { await authStorage.removeAccessToken(); await apolloClient.resetStore(); navigate('/'); };
  return (
    <View style={styles.container}>
      <ScrollView horizontal style={styles.scroll}>
        <AppBarTab to="/">Repositories</AppBarTab>
        {signedIn && <AppBarTab to="/create-review">Create a review</AppBarTab>}
        {signedIn && <AppBarTab to="/my-reviews">My reviews</AppBarTab>}
        {signedIn ? <AppBarTab onPress={signOut}>Sign out</AppBarTab> : <AppBarTab to="/signin">Sign in</AppBarTab>}
      </ScrollView>
    </View>
  );
};
export default AppBar;
