import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '../i18n';
import { App } from './App';

describe('App', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
  });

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
    expect(
      screen.getByRole('region', { name: 'Entender el problema antes de resolverlo' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sobre mí' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('region', { name: 'Trayectoria' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Experiencia' })).toHaveAttribute(
      'href',
      '#experience',
    );
    expect(screen.getByRole('region', { name: 'Proyectos personales' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('region', { name: 'Tecnologías y herramientas' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Habilidades' })).toHaveAttribute('href', '#skills');
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('region', { name: '¿Hablamos?' })).toBeInTheDocument();
  });

  it('switches the page language', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('button', { name: 'es' })).toBePressed();
    expect(screen.getByRole('button', { name: 'en' })).not.toBePressed();

    await user.click(screen.getByRole('button', { name: 'en' }));

    expect(screen.getByRole('button', { name: 'es' })).not.toBePressed();
    expect(screen.getByRole('button', { name: 'en' })).toBePressed();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Angular Frontend Developer',
    );
    expect(screen.getByText(/Frontend Developer with over 4 years/)).toBeInTheDocument();
    expect(screen.getByText(/Currently expanding my knowledge of React/)).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: 'Understanding the Problem Before Solving It' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('region', { name: 'Career History' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('region', { name: 'Personal Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('region', { name: 'Technologies and Tools' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#skills');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('region', { name: "Let's talk" })).toBeInTheDocument();
  });

  it('highlights the navigation link for the section currently at the top of the viewport', () => {
    render(<App />);

    const header = document.querySelector('header');
    if (!header) {
      throw new Error('The page header should be rendered.');
    }

    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 64));
    const sectionPositions = [
      ['about', -400],
      ['experience', -200],
      ['projects', 50],
      ['skills', 600],
      ['contact', 1000],
    ] as const;

    for (const [id, top] of sectionPositions) {
      const section = document.getElementById(id);
      if (!section) {
        throw new Error(`The ${id} section should be rendered.`);
      }
      vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, top, 100, 100));
    }

    act(() => window.dispatchEvent(new Event('scroll')));

    expect(screen.getByRole('link', { name: 'Proyectos' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    expect(screen.getByRole('link', { name: 'Experiencia' })).not.toHaveAttribute('aria-current');
  });

  it('marks Contact as active when the page reaches its scroll limit', () => {
    render(<App />);

    const header = document.querySelector('header');
    if (!header) {
      throw new Error('The page header should be rendered.');
    }

    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 100, 64));
    const contact = document.getElementById('contact');
    if (!contact) {
      throw new Error('The Contact section should be rendered.');
    }
    vi.spyOn(contact, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 1000, 100, 100));
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(4232);
    vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(768);
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);

    act(() => window.dispatchEvent(new Event('scroll')));

    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute(
      'aria-current',
      'location',
    );
  });

  it('opens and closes the mobile navigation with accessible state', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: 'Abrir menú de navegación' });
    const navigation = screen.getByRole('navigation', { name: 'Navegación principal' });

    expect(menuButton).toHaveAttribute('aria-controls', 'primary-navigation');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(navigation).toHaveClass('hidden');

    await user.click(menuButton);

    const closeButton = screen.getByRole('button', { name: 'Cerrar menú de navegación' });
    expect(closeButton).toHaveAttribute('aria-expanded', 'true');
    expect(navigation).toHaveClass('flex');

    await user.click(screen.getByRole('link', { name: 'Proyectos' }));

    expect(screen.getByRole('button', { name: 'Abrir menú de navegación' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(navigation).toHaveClass('hidden');
  });

  it('supports keyboard use of the menu and exposes the skip link first', async () => {
    const user = userEvent.setup();
    render(<App />);

    const skipLink = screen.getByRole('link', { name: 'Saltar al contenido' });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    await user.tab();
    expect(skipLink).toHaveFocus();

    const menuButton = screen.getByRole('button', { name: 'Abrir menú de navegación' });
    menuButton.focus();
    expect(menuButton).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Cerrar menú de navegación' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    await user.keyboard(' ');
    expect(screen.getByRole('button', { name: 'Abrir menú de navegación' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
