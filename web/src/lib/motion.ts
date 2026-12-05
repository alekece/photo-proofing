import {
	fly as svelteFly,
	scale as svelteScale,
	slide as svelteSlide,
	type TransitionConfig
} from 'svelte/transition';

type Transition<Params> = (node: Element, params?: Params) => TransitionConfig;

/**
 * Svelte transitions that play only when the element can be animated and the visitor has not asked
 * for reduced motion. Otherwise the element appears or leaves at once.
 */
function calm<Params>(transition: Transition<Params>): Transition<Params> {
	return (node, params) => {
		const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

		// A zero duration is not enough: Svelte still applies the final styles of a zero-length outro
		// through `Element.animate`, so the config must carry no `css` at all.
		return typeof node.animate === 'function' && !reduced
			? transition(node, params)
			: { duration: 0 };
	};
}

export const fly = calm(svelteFly);
export const scale = calm(svelteScale);
export const slide = calm(svelteSlide);
