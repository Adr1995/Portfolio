import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Skills } from './Skills';

describe('Skills', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders the four skill groups and core technologies', () => {
    render(<Skills />);

    expect(screen.getByRole('region', { name: 'Tecnologías y herramientas' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Frontend' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Backend y datos' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Testing y calidad de código' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Herramientas y aprendizaje actual' }),
    ).toBeInTheDocument();

    expect(screen.getAllByText('Fortaleza principal')).toHaveLength(2);
    expect(screen.getByText('Aprendiendo')).toBeInTheDocument();
    expect(screen.getByText('Experiencia básica')).toBeInTheDocument();
  });

  it('switches the section to English', async () => {
    render(<Skills />);

    await i18n.changeLanguage('en');

    expect(screen.getByRole('region', { name: 'Technologies and Tools' })).toBeInTheDocument();
    expect(screen.getAllByText('Core strength')).toHaveLength(2);
    expect(screen.getByText('Learning')).toBeInTheDocument();
    expect(screen.getByText('Basic experience')).toBeInTheDocument();
  });

  it('uses semantic heading and region elements', () => {
    render(<Skills />);

    const section = screen.getByRole('region', { name: 'Tecnologías y herramientas' });
    expect(section).toHaveAttribute('id', 'skills');
    expect(screen.getByRole('heading', { level: 2 })).toBeVisible();
  });
});
