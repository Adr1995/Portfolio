import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Footer } from './Footer';

describe('Footer', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders the Spanish identity, copyright, and technology note', () => {
    render(<Footer />);

    const currentYear = new Date().getFullYear();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByText('Adrián A. H.')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText(`© ${currentYear} Adrián A. H.`)).toBeInTheDocument();
    expect(screen.getByText('Hecho con React y TypeScript')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('renders the English copyright and technology note', async () => {
    render(<Footer />);

    await i18n.changeLanguage('en');

    const currentYear = new Date().getFullYear();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByText('Adrián A. H.')).toBeInTheDocument();
    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText(`© ${currentYear} Adrián A. H.`)).toBeInTheDocument();
    expect(screen.getByText('Built with React and TypeScript')).toBeInTheDocument();
  });
});
