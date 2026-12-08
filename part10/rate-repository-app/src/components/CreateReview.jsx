import { View, StyleSheet, Pressable } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import FormikTextInput from './FormikTextInput';
import Text from './Text';
import theme from '../theme';
import useCreateReview from '../hooks/useCreateReview';
const styles = StyleSheet.create({ container: { padding: 15, backgroundColor: theme.colors.white }, button: { backgroundColor: theme.colors.primary, padding: 15, borderRadius: 4, alignItems: 'center', marginTop: 10 } });
const validationSchema = yup.object().shape({
  repositoryName: yup.string().required('Repository name is required'),
  ownerName: yup.string().required('Repository owner name is required'),
  rating: yup.number().integer('Rating must be an integer').min(0, 'Rating must be between 0 and 100').max(100, 'Rating must be between 0 and 100').required('Rating is required'),
  text: yup.string(),
});
const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();
  const onSubmit = async (values) => { try { const data = await createReview(values); navigate(`/${data.createReview.repositoryId}`); } catch (e) { console.log(e); } };
  return (
    <Formik initialValues={{ repositoryName: '', ownerName: '', rating: '', text: '' }} validationSchema={validationSchema} onSubmit={onSubmit}>
      {({ handleSubmit }) => (
        <View style={styles.container}>
          <FormikTextInput name="repositoryName" placeholder="Repository name" />
          <FormikTextInput name="ownerName" placeholder="Repository owner name" />
          <FormikTextInput name="rating" placeholder="Rating between 0 and 100" keyboardType="numeric" />
          <FormikTextInput name="text" placeholder="Review" multiline />
          <Pressable onPress={handleSubmit} style={styles.button}><Text color="white" fontWeight="bold">Create a review</Text></Pressable>
        </View>
      )}
    </Formik>
  );
};
export default CreateReview;
