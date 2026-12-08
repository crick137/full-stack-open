import { View, StyleSheet, Pressable } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import theme from '../theme';
import useSignIn from '../hooks/useSignIn';
const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: theme.colors.white },
  button: { backgroundColor: theme.colors.primary, padding: 15, borderRadius: 4, alignItems: 'center', marginTop: 10 },
});
const validationSchema = yup.object().shape({ username: yup.string().required('Username is required'), password: yup.string().required('Password is required') });
export const SignInContainer = ({ onSubmit }) => (
  <Formik initialValues={{ username: '', password: '' }} validationSchema={validationSchema} onSubmit={onSubmit}>
    {({ handleSubmit }) => (
      <View style={styles.container}>
        <FormikTextInput name="username" placeholder="Username" />
        <FormikTextInput name="password" placeholder="Password" secureTextEntry />
        <Pressable onPress={handleSubmit} style={styles.button}><Text color="white" fontWeight="bold">Sign in</Text></Pressable>
      </View>
    )}
  </Formik>
);
const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const onSubmit = async (values) => { const { username, password } = values; try { await signIn({ username, password }); navigate('/'); } catch (e) { console.log(e); } };
  return <SignInContainer onSubmit={onSubmit} />;
};
export default SignIn;
