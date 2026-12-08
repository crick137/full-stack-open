import { StyleSheet, View } from 'react-native';
import { Route, Routes, Navigate, NativeRouter } from 'react-router-native';
import AppBar from './AppBar';
import RepositoryList from './RepositoryList';
import SignIn from './SignIn';
import SingleRepository from './SingleRepository';
import CreateReview from './CreateReview';
import SignUp from './SignUp';
import MyReviews from './MyReviews';
import theme from '../theme';
const styles = StyleSheet.create({ container: { flexGrow: 1, flexShrink: 1, backgroundColor: theme.colors.mainBackground } });
const Main = () => (
  <View style={styles.container}>
    <NativeRouter>
      <AppBar />
      <Routes>
        <Route path="/" element={<RepositoryList />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/create-review" element={<CreateReview />} />
        <Route path="/my-reviews" element={<MyReviews />} />
        <Route path="/:id" element={<SingleRepository />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </NativeRouter>
  </View>
);
export default Main;
