import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Experience } from './Experience';

describe('Experience', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders both roles in reverse chronological order', () => {
    render(<Experience />);

    expect(screen.getByRole('region', { name: 'Trayectoria profesional' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Trayectoria profesional');

    const roles = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    expect(roles).toEqual(['Frontend Developer', 'Full Stack Developer']);
  });

  it('shows the Spanish experience details and responsibilities', () => {
    render(<Experience />);

    expect(screen.getByText('KEAPPS · Proyecto para Indra / Banco Santander')).toBeInTheDocument();
    expect(screen.getByText('septiembre de 2024 – julio de 2026')).toBeInTheDocument();
    expect(screen.getByText('Buscorepuestos')).toBeInTheDocument();
    expect(screen.getByText('enero de 2022 – agosto de 2024')).toBeInTheDocument();
    expect(screen.getByText(/panel administrativo/)).toBeInTheDocument();
    expect(screen.getByText(/Kommo/)).toBeInTheDocument();
    expect(screen.queryByText(/Etapa actual/i)).not.toBeInTheDocument();
  });

  it('switches the experience content to English', async () => {
    render(<Experience />);

    await i18n.changeLanguage('en');

    expect(screen.getByRole('region', { name: 'Professional Experience' })).toBeInTheDocument();
    expect(screen.getByText('KEAPPS · Indra / Banco Santander project')).toBeInTheDocument();
    expect(screen.getByText('September 2024 – July 2026')).toBeInTheDocument();
    expect(screen.getByText('January 2022 – August 2024')).toBeInTheDocument();
    expect(screen.getByText(/administrative panel/)).toBeInTheDocument();
  });
});
