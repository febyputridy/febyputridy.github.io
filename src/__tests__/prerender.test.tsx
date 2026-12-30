import { describe, expect, it } from 'vitest';
import { render, routes } from '../entry-server';

describe('prerender', () => {
  it.each(routes)('%s renders with head data', (route) => {
    const { html, head } = render(route);
    expect(html).toContain('<main');
    expect(head?.title).toContain('Feby');
    expect(head?.lang).toBe(route.startsWith('/id') ? 'id' : 'en');
  });
});
