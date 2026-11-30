import { isLocale, type Locale } from '#lib/paraglide/runtime.js';
import { parseSettings, type WorkspaceSettings } from '#lib/settings/settings.js';
import { apiUrl } from './api.js';
import { readWorkspaceJson } from './http.js';

const UNAVAILABLE = 'Settings are temporarily unavailable. Please try again.';

/** Server-side read with the request cookie; 401 redirects to sign-in, other failures become 503. */
export async function getSettings(
	fetcher: typeof fetch,
	cookie: string | null
): Promise<WorkspaceSettings> {
	const [settings, language] = await Promise.all([
		readWorkspaceJson(fetcher, cookie, '/api/v1/settings', (body) => parseSettings(body), {
			unavailable: UNAVAILABLE
		}),
		readLanguage(fetcher)
	]);

	return { ...settings, language: language ?? settings.language };
}

/** The saved language; without an answer the page keeps the settings default, as the locale does. */
async function readLanguage(fetcher: typeof fetch): Promise<Locale | undefined> {
	try {
		const response = await fetcher(apiUrl('/api/v1/language'), { cache: 'no-store' });
		const language = response.ok ? (await response.json())?.language : undefined;

		return isLocale(language) ? language : undefined;
	} catch {
		return undefined;
	}
}
