import { afterEach, describe, expect, it, vi } from 'vitest';
import { fly, scale, slide } from './motion';

function animatable() {
	return Object.assign(document.createElement('div'), { animate: vi.fn() });
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe('motion', () => {
	it('plays the transition when the element can be animated', () => {
		vi.stubGlobal('matchMedia', () => ({ matches: false }));

		const config = slide(animatable(), { duration: 200 });

		expect(config.duration).toBe(200);
		expect(config.css).toBeTypeOf('function');
	});

	it.each([
		['fly', fly],
		['scale', scale],
		['slide', slide]
	])('leaves %s at once, with no styles to apply, without the Web Animations API', (_, play) => {
		expect(play(document.createElement('div'), { duration: 200 })).toEqual({ duration: 0 });
	});

	it('leaves at once when the visitor asks for reduced motion', () => {
		const matchMedia = vi.fn((query: string) => ({
			matches: query === '(prefers-reduced-motion: reduce)'
		}));
		vi.stubGlobal('matchMedia', matchMedia);

		expect(slide(animatable(), { duration: 200 })).toEqual({ duration: 0 });
		expect(matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
	});
});
