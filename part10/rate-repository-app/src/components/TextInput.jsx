import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import theme from '../theme';
const styles = StyleSheet.create({
  textInput: { borderWidth: 1, borderColor: '#c0c0c0', borderRadius: 4, padding: 10, marginVertical: 5, fontFamily: theme.fonts.main },
  error: { borderColor: theme.colors.error },
});
const TextInput = ({ style, error, ...props }) => {
  const textInputStyle = [styles.textInput, error && styles.error, style];
  return <NativeTextInput style={textInputStyle} {...props} />;
};
export default TextInput;
