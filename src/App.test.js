import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Quote Generator heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Quote Generator/i);
  expect(headingElement).toBeInTheDocument();
});
