import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Projects } from './Projects';

describe('Projects', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders the Spanish empty state', () => {
    render(<Projects />);

    expect(screen.getByRole('region', { name: 'Proyectos personales' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Proyectos personales');
    expect(
      screen.getByText(/Estoy trabajando en nuevos proyectos para poner en práctica/),
    ).toBeInTheDocument();
    expect(screen.getByText('Próximamente, nuevos proyectos.')).toBeInTheDocument();
  });

  it('switches the section to English', async () => {
    render(<Projects />);

    await i18n.changeLanguage('en');

    expect(screen.getByRole('region', { name: 'Personal Projects' })).toBeInTheDocument();
    expect(screen.getByText(/I'm working on new projects/)).toBeInTheDocument();
    expect(screen.getByText('New projects coming soon.')).toBeInTheDocument();
  });

  it('uses semantic heading and region elements', () => {
    render(<Projects />);

    const section = screen.getByRole('region', { name: 'Proyectos personales' });
    expect(section).toHaveAttribute('id', 'projects');
    expect(screen.getByRole('heading', { level: 2 })).toBeVisible();
  });
});
