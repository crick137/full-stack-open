import { render, screen, within } from '@testing-library/react-native';
import { MemoryRouter } from 'react-router-native';
import RepositoryListContainer from '../../components/RepositoryListContainer';
describe('RepositoryList', () => {
  it('renders repository information', async () => {
    const repositories = {
      totalCount: 8,
      pageInfo: { hasNextPage: true, endCursor: 'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NjQwMDAwXQ==', startCursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjYxODAwMDBd' },
      edges: [
        { node: { id: 'jaredpalmer.formik', fullName: 'jaredpalmer/formik', description: 'Build forms in React, without the tears', language: 'TypeScript', forksCount: 1619, stargazersCount: 21856, ratingAverage: 88, reviewCount: 3, ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4' }, cursor: 'WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjYxODAwMDBd' },
        { node: { id: 'async-library.react-async', fullName: 'async-library/react-async', description: 'Flexible promise-based React data loader', language: 'JavaScript', forksCount: 69, stargazersCount: 1760, ratingAverage: 72, reviewCount: 3, ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/54310907?v=4' }, cursor: 'WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NjQwMDAwXQ==' },
      ],
    };
    await render(<MemoryRouter><RepositoryListContainer repositories={repositories} /></MemoryRouter>);
    const repositoryItems = screen.getAllByTestId('repositoryItem');
    expect(repositoryItems).toHaveLength(2);
    const [first, second] = repositoryItems;
    expect(within(first).getByText('jaredpalmer/formik')).toBeDefined();
    expect(within(first).getByText('Build forms in React, without the tears')).toBeDefined();
    expect(within(first).getByText('TypeScript')).toBeDefined();
    expect(within(first).getByText('21.9k')).toBeDefined();
    expect(within(first).getByText('1.6k')).toBeDefined();
    expect(within(first).getByText('3')).toBeDefined();
    expect(within(first).getByText('88')).toBeDefined();
    expect(within(second).getByText('async-library/react-async')).toBeDefined();
    expect(within(second).getByText('Flexible promise-based React data loader')).toBeDefined();
    expect(within(second).getByText('JavaScript')).toBeDefined();
    expect(within(second).getByText('1.8k')).toBeDefined();
    expect(within(second).getByText('69')).toBeDefined();
    expect(within(second).getByText('72')).toBeDefined();
  });
});
