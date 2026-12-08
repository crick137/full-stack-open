import { useMemo } from 'react';
import { ApolloProvider } from '@apollo/client';
import createApolloClient from './utils/apolloClient';
import AuthStorage from './utils/authStorage';
import AuthStorageContext from './contexts/AuthStorageContext';
import Main from './components/Main';
const authStorage = new AuthStorage();
const App = () => {
  const apolloClient = useMemo(() => createApolloClient(authStorage), []);
  return (
    <ApolloProvider client={apolloClient}>
      <AuthStorageContext.Provider value={authStorage}>
        <Main />
      </AuthStorageContext.Provider>
    </ApolloProvider>
  );
};
export default App;
