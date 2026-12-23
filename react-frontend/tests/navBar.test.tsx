import { render, screen } from '@testing-library/react';
import NavBar from '@/components/ui/NavBar';

let mockPathname = '/';
jest.mock('next/navigation', () => ({ usePathname: () => mockPathname }));

describe('NavBar', () => {
  it('links to every page', () => {
    render(<NavBar />);
    expect(screen.getByRole('link', { name: /^Quiz/ }).getAttribute('href')).toBe('/quiz');
    expect(screen.getByRole('link', { name: /^Match/ }).getAttribute('href')).toBe('/match');
    expect(screen.getByRole('link', { name: /^Chart/ }).getAttribute('href')).toBe('/chart');
    expect(screen.getByRole('link', { name: /^Home/ }).getAttribute('href')).toBe('/');
  });

  it('marks only the current page', () => {
    mockPathname = '/match';
    render(<NavBar />);
    expect(screen.getByRole('link', { name: /^Match/ }).getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('link', { name: /^Quiz/ }).getAttribute('aria-current')).toBeNull();
    expect(screen.getByRole('link', { name: /^Home/ }).getAttribute('aria-current')).toBeNull();
  });
});
