import { render, screen } from '@testing-library/react';
import Header from './Components/Header';

test('renders blogs heading in header', () => {
  render(<Header />);
  const headingElement = screen.getByText(/blogs/i);
  expect(headingElement).toBeInTheDocument();
});
