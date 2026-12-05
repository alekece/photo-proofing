<script lang="ts" module>
	export type SaveStatus = 'idle' | 'saving';

	/** A save shows its spinner at least this long, so a fast one is still seen to happen. */
	const MIN_BUSY_MS = 200;
</script>

<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { LoaderCircle } from '@lucide/svelte';
	import Button from '#lib/components/ui/Button/Button.svelte';

	let {
		status,
		disabled = false,
		onclick,
		class: className = ''
	}: {
		/** The owner drives the pending state. */
		status: SaveStatus;
		/** Nothing to save. While saving the button ignores clicks without greying out. */
		disabled?: boolean;
		onclick: () => void;
		class?: string;
	} = $props();

	let lingering = $state(false);
	let startedAt = 0;

	$effect.pre(() => {
		if (status !== 'idle') {
			startedAt = performance.now();
			lingering = true;

			return;
		}

		const remaining = MIN_BUSY_MS - (performance.now() - startedAt);

		if (remaining <= 0) {
			lingering = false;

			return;
		}

		const timer = setTimeout(() => (lingering = false), remaining);

		return () => clearTimeout(timer);
	});

	const busy = $derived(status !== 'idle' || lingering);
</script>

<Button
	{disabled}
	size="sm"
	aria-disabled={busy || undefined}
	aria-label={busy ? m.studio_saving() : undefined}
	onclick={() => !busy && onclick()}
	class="relative inline-grid aria-disabled:cursor-default {className}"
>
	<span class:invisible={busy}>{m.settings_save()}</span>
	{#if busy}
		<span class="absolute inset-0 grid place-items-center" aria-hidden="true">
			<LoaderCircle size={16} class="animate-spin motion-reduce:animate-none" />
		</span>
	{/if}
</Button>
<span role="status" class="sr-only">
	{busy ? m.studio_saving() : ''}
</span>
