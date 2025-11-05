import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TSTU header', () => {
  render(<App />);
  const headerElement = screen.getByText(/ТГТУ/i);
  expect(headerElement).toBeInTheDocument();
});
