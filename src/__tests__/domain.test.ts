import { describe, expect, it } from 'vitest';
import { GAMES_REPOSITORY } from '@/data/gamesRepository';
import {
  countGamesByStatus,
  filterGames,
  getGameBySlug,
  getReleasedGames,
} from '@/domain/studio/catalog';
import { validateContactPayload } from '@/domain/contact/validation';
import { PlaceholderContactTransport } from '@/domain/contact/contactService';

describe('Studio Catalog Domain', () => {
  it('identifies exactly Unparallel 2D and Gravity Board 2D as released titles', () => {
    const released = getReleasedGames(GAMES_REPOSITORY);
    expect(released.map((g) => g.slug).sort()).toEqual([
      'gravity-board-2d',
      'unparallel-2d',
    ]);
  });

  it('counts all catalog buckets accurately', () => {
    const counts = countGamesByStatus(GAMES_REPOSITORY);
    expect(counts.released).toBe(2);
    expect(counts['in-development']).toBe(1);
    expect(counts.prototype).toBeGreaterThanOrEqual(3);
    expect(counts.all).toBe(
      counts.released + counts['in-development'] + counts.prototype,
    );
  });

  it('orders released titles before in-development and prototypes in "all" view', () => {
    const all = filterGames(GAMES_REPOSITORY, 'all');
    expect(all[0]?.status).toBe('released');
    expect(all[1]?.status).toBe('released');
    expect(all[2]?.status).toBe('in-development');
  });

  it('finds games by slug cleanly', () => {
    expect(getGameBySlug(GAMES_REPOSITORY, 'unparallel-2d')?.title).toBe(
      'Unparallel 2D',
    );
    expect(getGameBySlug(GAMES_REPOSITORY, 'non-existent')).toBeUndefined();
  });
});

describe('Contact Domain Validation & Transport', () => {
  it('rejects invalid payloads with per-field errors', () => {
    const result = validateContactPayload({
      name: 'A',
      email: 'invalid-email',
      topic: 'general',
      message: 'short',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    }
  });

  it('trims and accepts valid contact payloads', () => {
    const result = validateContactPayload({
      name: '  Raghu  ',
      email: '  player@example.com  ',
      topic: 'press',
      message: '  Would love to feature Gravity Board 2D in our indie roundup!  ',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.name).toBe('Raghu');
      expect(result.data.email).toBe('player@example.com');
    }
  });

  it('dispatches through PlaceholderContactTransport and returns a receipt', async () => {
    const transport = new PlaceholderContactTransport(5);
    const receipt = await transport.submit({
      name: 'Tester',
      email: 'tester@example.com',
      topic: 'feedback',
      message: 'Unparallel 2D feels super crisp!',
    });

    expect(receipt.mode).toBe('placeholder');
    expect(receipt.referenceId).toMatch(/^FGS-/);
  });
});
