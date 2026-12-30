import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { profile } from '../content/profile';
import { projects } from '../content/projects';

describe('content', () => {
  it('has unique project slugs', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });
  it('points only at pictures that exist', () => {
    const files = [profile.photo, ...projects.flatMap((p) => [...p.images, ...(p.videos ?? []).map((v) => v.image), ...(p.events ?? []).map((e) => e.image), ...(p.links ?? []).flatMap((x) => x.image ?? [])])];
    expect(files.filter((f) => !existsSync(`public/${f}`))).toEqual([]);
  });
});
