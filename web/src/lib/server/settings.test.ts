import { describe, expect, it, vi } from 'vitest';
import { getSettings } from './settings';

const body = {
	studio_name: 'Studio',
	mark: 'name',
	pattern: 'repeat',
	position: 8,
	size: 2,
	signature: 'name',
	signature_size: 4,
	proof_quality: 'medium',
	watermark_opacity: 0,
	watermark_text_color: '#A12B3C',
	has_logo: false
};

describe('getSettings', () => {
	it('parses the settings and forwards the cookie', async () => {
		const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(body)));

		expect(await getSettings(fetcher, 'pp_session=x')).toMatchObject({
			studioName: 'Studio',
			watermarkOpacity: 0,
			watermarkTextColor: '#A12B3C'
		});
		expect(fetcher).toHaveBeenCalledWith(
			expect.stringContaining('/api/v1/settings'),
			expect.objectContaining({ headers: { Cookie: 'pp_session=x' }, cache: 'no-store' })
		);
	});

	it('reads the workspace language from its own route', async () => {
		const fetcher = vi.fn(async (url: string) =>
			url.endsWith('/api/v1/language')
				? Response.json({ language: 'fr' })
				: new Response(JSON.stringify(body))
		);

		expect((await getSettings(fetcher as typeof fetch, 'pp_session=x')).language).toBe('fr');
	});

	it('keeps the default language when the language route cannot answer', async () => {
		const fetcher = vi.fn(async (url: string) =>
			url.endsWith('/api/v1/language')
				? new Response(null, { status: 404 })
				: new Response(JSON.stringify(body))
		);

		expect((await getSettings(fetcher as typeof fetch, null)).language).toBe('en');
	});

	it('redirects to sign-in on 401 and fails with 503 otherwise', async () => {
		await expect(
			getSettings(vi.fn().mockResolvedValue(new Response('{}', { status: 401 })), null)
		).rejects.toMatchObject({ status: 303, location: '/login' });
		await expect(
			getSettings(vi.fn().mockResolvedValue(new Response('{}', { status: 500 })), null)
		).rejects.toMatchObject({ status: 503 });
		await expect(
			getSettings(vi.fn().mockRejectedValue(new Error('down')), null)
		).rejects.toMatchObject({ status: 503 });
		await expect(
			getSettings(vi.fn().mockResolvedValue(new Response('{"studio_name":1}')), null)
		).rejects.toMatchObject({ status: 503 });
	});
});
