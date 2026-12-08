import { View, StyleSheet, Pressable } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import theme from '../theme';
import useSignUp from '../hooks/useSignUp';
import useSignIn from '../hooks/useSignIn';
const styles = StyleSheet.create({ container: { padding: 15, backgroundColor: theme.colors.white }, button: { backgroundColor: theme.colors.primary, padding: 15, borderRadius: 4, alignItems: 'center', marginTop: 10 } });
const validationSchema = yup.object().shape({
  username: yup.string().min(1, 'Username must be between 1 and 30 characters').max(30, 'Username must be between 1 and 30 characters').required('Username is required'),
  password: yup.string().min(5, 'Password must be between 5 and 50 characters').max(50, 'Password must be between 5 and 50 characters').required('Password is required'),
  passwordConfirmation: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match').required('Password confirmation is required'),
});
const SignUp = () => {
  const [signUp] = useSignUp();
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const onSubmit = async (values) => { const { username, password } = values; try { await signUp({ username, password }); await signIn({ username, password }); navigate('/'); } catch (e) { console.log(e); } };
  return (
    <Formik initialValues={{ username: '', password: '', passwordConfirmation: '' }} validationSchema={validationSchema} onSubmit={onSubmit}>
      {({ handleSubmit }) => (
        <View style={styles.container}>
          <FormikTextInput name="username" placeholder="Username" />
          <FormikTextInput name="password" placeholder="Password" secureTextEntry />
          <FormikTextInput name="passwordConfirmation" placeholder="Password confirmation" secureTextEntry />
          <Pressable onPress={handleSubmit} style={styles.button}><Text color="white" fontWeight="bold">Sign up</Text></Pressable>
        </View>
      )}
    </Formik>
  );
};
export default SignUp;
