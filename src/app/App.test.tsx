import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the localized application shell', () => {
    render(<App />);

    expect(screen.getByText('Base de la aplicación lista.')).toBeInTheDocument();
  });
});
