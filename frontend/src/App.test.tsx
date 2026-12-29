import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the application title', () => {
    render(<App />);
    const heading = screen.getByText(/OSS Contribution Tracker/i);
    expect(heading).toBeInTheDocument();
  });
});