import { describe, it, expect, vi } from 'vitest';
import type { AnchorHTMLAttributes } from 'react';
import { render, screen } from '@testing-library/react';
import ServicesIndex, { type ServiceIndexRow } from './ServicesIndex';

// next/link prefetches through IntersectionObserver, which the global test
// setup mocks as a plain function (not a constructor). A plain anchor is enough
// to check the hrefs and accessible names.
vi.mock('next/link', () => ({
  default: ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const rows: ServiceIndexRow[] = [
  { title: 'Website development', description: 'New sites that load fast.', link: '/services/website-development' },
  { title: 'Website redesign', description: 'A new look for an old site.', link: '/services/website-redesign' },
  { title: 'Maintenance', description: 'Updates and backups.', link: '/services/maintenance' },
  { title: 'Web apps & AI', description: 'An idea for a tool?', link: '/contact' },
];

describe('ServicesIndex', () => {
  it('renders one numbered link row per entry inside an ordered list', () => {
    const { container } = render(
      <ServicesIndex sectionTitle="SERVICES" intro="What I do." rows={rows} viewMoreLink="/services" />,
    );

    const items = container.querySelectorAll('ol.services-index__list > li');
    expect(items).toHaveLength(4);
    expect([...container.querySelectorAll('.services-index__number')].map((n) => n.textContent)).toEqual([
      '01',
      '02',
      '03',
      '04',
    ]);
    expect([...items].map((item) => item.querySelector('a')?.getAttribute('href'))).toEqual(rows.map((row) => row.link));
    expect(screen.getByRole('heading', { name: 'SERVICES' })).toBeTruthy();
    expect(screen.getByText('What I do.')).toBeTruthy();
  });

  it('puts title and description in the link once, with the number and arrow hidden from screen readers', () => {
    render(<ServicesIndex sectionTitle="SERVICES" rows={rows} />);

    const link = screen.getByRole('link', { name: 'Web apps & AI An idea for a tool?' });
    expect(link.getAttribute('href')).toBe('/contact');
    expect(link.querySelector('.services-index__number')?.getAttribute('aria-hidden')).toBe('true');
    expect(link.querySelector('img')?.getAttribute('alt')).toBe('');
    expect(screen.getAllByText('An idea for a tool?')).toHaveLength(1);
  });

  it('renders no images other than the arrows', () => {
    const { container } = render(<ServicesIndex sectionTitle="SERVICES" rows={rows} />);
    const sources = [...container.querySelectorAll('img')].map((img) => img.getAttribute('src') ?? '');
    expect(sources).toHaveLength(4);
    expect(sources.every((src) => src.includes('arrow-active.svg'))).toBe(true);
  });

  it('shows VIEW MORE in the page language on desktop and phone', () => {
    render(<ServicesIndex sectionTitle="LEISTUNGEN" rows={rows} viewMoreLink="/de/services" lang="de" />);
    const viewMore = screen.getAllByRole('link', { name: 'MEHR ANSEHEN' });
    expect(viewMore).toHaveLength(2);
    expect(viewMore.every((link) => link.getAttribute('href') === '/de/services')).toBe(true);
  });
});
