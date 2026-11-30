<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import CopyButton from '#lib/components/CopyButton.svelte';
	import Input from '#lib/components/ui/Input/Input.svelte';
	import { cn } from '#lib/utils.js';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		link,
		label = m.copy_link_label(),
		readonly = true,
		ref = $bindable(null),
		copyDisabled = false,
		class: className,
		inputClass,
		buttonClass,
		statusClass = 'basis-full text-xs',
		...inputProps
	}: Pick<
		HTMLInputAttributes,
		'id' | 'inputmode' | 'pattern' | 'maxlength' | 'placeholder' | 'oninput' | 'onblur'
	> & {
		link: string;
		label?: string;
		/** An editable field copies what is typed, as long as the owner keeps `link` in step. */
		readonly?: boolean;
		ref?: HTMLInputElement | null;
		copyDisabled?: boolean;
		class?: string;
		inputClass?: string;
		buttonClass?: string;
		statusClass?: string;
	} = $props();
</script>

<div class={cn('relative flex flex-wrap gap-y-2', className)}>
	<Input
		{...inputProps}
		bind:ref
		{readonly}
		value={link}
		aria-label={label}
		class={cn(
			'bg-muted/40 min-h-0 min-w-0 flex-1 cursor-default truncate rounded-lg border-border py-[0.5625rem] pr-11 pl-2.5 font-mono text-sm text-muted-foreground focus-visible:outline-none',
			inputClass
		)}
	/>
	<CopyButton
		icon
		value={link}
		disabled={copyDisabled}
		fallbackInput={ref}
		class={cn('absolute top-[1.125rem] right-1.5 -translate-y-1/2', buttonClass)}
		{statusClass}
	/>
</div>
