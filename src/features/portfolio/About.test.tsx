import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { About } from './About';

describe('About', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders the section and its main elements', () => {
    render(<About />);

    expect(
      screen.getByRole('region', { name: 'Entender el problema antes de resolverlo' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Entender el problema antes de resolverlo',
    );
    expect(screen.getByText('4+ años')).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('shows the Spanish professional profile', () => {
    render(<About />);

    expect(
      screen.getByText(/Mi trayectoria profesional comenzó en una startup/),
    ).toBeInTheDocument();
    expect(screen.getByText(/proyecto para el Banco Santander/)).toBeInTheDocument();
    expect(
      screen.getByText(/comprender las necesidades reales detrás de cada proyecto/),
    ).toBeInTheDocument();
    expect(screen.getByText('Aplicaciones web corporativas')).toBeInTheDocument();
  });

  it('switches correctly to English', async () => {
    render(<About />);

    await i18n.changeLanguage('en');

    expect(
      screen.getByRole('region', { name: 'Understanding the Problem Before Solving It' }),
    ).toBeInTheDocument();
    expect(screen.getByText('4+ years')).toBeInTheDocument();
    expect(screen.getByText(/My professional journey began at a startup/)).toBeInTheDocument();
    expect(screen.getByText(/project for Banco Santander/)).toBeInTheDocument();
    expect(
      screen.getByText(/understanding the real needs behind each project/),
    ).toBeInTheDocument();
    expect(screen.getByText('Corporate web applications')).toBeInTheDocument();
  });

  it('uses semantic heading, region and list elements', () => {
    render(<About />);

    expect(screen.getByRole('heading', { level: 2 })).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('Experiencia en desarrollo frontend').tagName).toBe('DT');
  });
});
