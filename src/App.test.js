import { render, screen } from '@testing-library/react';
import App from './App';

test('renders All filter button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/All/i);
  expect(buttonElement).toBeInTheDocument();
});
