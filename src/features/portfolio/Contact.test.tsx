import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../i18n';
import { Contact } from './Contact';

describe('Contact', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

  afterEach(() => cleanup());

  it('renders the Spanish content and contact methods accessibly', () => {
    render(<Contact />);

    expect(screen.getByRole('region', { name: '¿Hablamos?' })).toHaveAttribute('id', 'contact');
    expect(
      screen.getByText(
        'Me interesa conocer nuevos proyectos y oportunidades profesionales. Si crees que mi perfil puede encajar, estaré encantado de conversar.',
      ),
    ).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: 'Enviar un correo' });
    expect(emailLink).toHaveAttribute('href', 'mailto:adrian.arb.hdez@gmail.com');
    expect(screen.queryByText('adrian.arb.hdez@gmail.com')).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/adri%C3%A1n-arbelo-hern%C3%A1ndez/',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Adr1995/Portfolio',
    );
    for (const link of [
      screen.getByRole('link', { name: 'LinkedIn' }),
      screen.getByRole('link', { name: 'GitHub' }),
    ]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('switches the section content to English', async () => {
    render(<Contact />);

    await i18n.changeLanguage('en');

    expect(screen.getByRole('region', { name: "Let's talk" })).toBeInTheDocument();
    expect(screen.getByText(/I'm always interested in exploring new projects/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      'mailto:adrian.arb.hdez@gmail.com',
    );
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  });
});
