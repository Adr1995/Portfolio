import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  afterEach(() => cleanup());

  it('renders the localized header and hero', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Angular Frontend Developer',
    );
    expect(screen.getByText(/Desarrollador Frontend con más de 4 años/)).toBeInTheDocument();
    expect(
      screen.getByText(/Actualmente ampliando mis conocimientos en React/),
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explorar proyectos' })).toHaveAttribute(
      'href',
      '#projects',
    );
  });

  it('switches the page language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'en' }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Angular Frontend Developer',
    );
    expect(screen.getByText(/Frontend Developer with over 4 years/)).toBeInTheDocument();
    expect(screen.getByText(/Currently expanding my knowledge of React/)).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
  });
});
