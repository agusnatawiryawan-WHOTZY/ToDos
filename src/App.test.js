import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the navbar and footer', () => {
  render(<App />);

  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('About')).toBeInTheDocument();
  expect(screen.getByText('Ini Footer')).toBeInTheDocument();
});
