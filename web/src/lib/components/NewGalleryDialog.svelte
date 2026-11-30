<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocalTimeZone, today } from '@internationalized/date';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import Button from '#lib/components/ui/Button/Button.svelte';
	import DatePicker from '#lib/components/ui/DatePicker/DatePicker.svelte';
	import Dialog from '#lib/components/ui/Dialog/Dialog.svelte';
	import Input from '#lib/components/ui/Input/Input.svelte';
	import Label from '#lib/components/ui/Label/Label.svelte';
	import { createGallery, updateGallery } from '#lib/gallery/api.js';
	import { TITLE_MAX } from '#lib/gallery/format.js';
	import { ApiError } from '#lib/http.js';

	let {
		onclose,
		create = createGallery,
		update = updateGallery
	}: {
		onclose: () => void;
		create?: typeof createGallery;
		update?: typeof updateGallery;
	} = $props();

	let field = $state<HTMLInputElement | null>(null);
	let title = $state('');
	let shootDate = $state<string | null>(today(getLocalTimeZone()).toString());
	let error = $state('');
	let creating = $state(false);

	onMount(() => field?.focus());

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (creating) return;

		const trimmed = title.trim();

		if (trimmed === '') {
			error = m.new_gallery_title_required();

			return;
		}
		if (trimmed.length > TITLE_MAX) {
			error = m.new_gallery_title_too_long({ max: TITLE_MAX });

			return;
		}

		creating = true;
		error = '';

		try {
			const gallery = await create();

			// The gallery exists even if naming it fails; the title can be set on its own page.
			await update(
				gallery.id,
				shootDate ? { title: trimmed, shoot_date: shootDate } : { title: trimmed }
			).catch(() => undefined);
			await goto(`/dashboard/${gallery.id}`);
		} catch (cause) {
			if (cause instanceof ApiError && cause.status === 401) {
				await goto('/login?expired=1', { refreshAll: true });

				return;
			}

			error = m.new_gallery_failed();
		} finally {
			creating = false;
		}
	}
</script>

<Dialog
	{onclose}
	formMotion
	dismissible={!creating}
	labelledby="new-gallery-title"
	class="m-auto w-[min(24rem,calc(100vw-2rem))] overflow-visible rounded-dialog border border-border bg-panel p-6 text-foreground shadow-xl"
>
	{#snippet children(close)}
		<form onsubmit={submit} class="grid gap-4" aria-busy={creating}>
			<h2 id="new-gallery-title" class="pr-10 text-xl">{m.new_gallery_title()}</h2>
			<div class="grid gap-2">
				<div class="flex items-center gap-1">
					<Label for="new-gallery-field" class="font-normal">{m.new_gallery_field()}</Label>
					<span aria-hidden="true" class="text-danger">*</span>
				</div>
				<Input
					bind:ref={field}
					id="new-gallery-field"
					bind:value={title}
					placeholder={m.new_gallery_placeholder()}
					aria-describedby={error ? 'new-gallery-error' : undefined}
					aria-invalid={error ? true : undefined}
					aria-required="true"
					disabled={creating}
				/>
				{#if error}
					<p id="new-gallery-error" role="alert" class="text-sm text-danger">{error}</p>
				{/if}
			</div>
			<div class="grid gap-2">
				<Label for="new-gallery-shoot-date" class="font-normal">{m.shoot_date_label()}</Label>
				<DatePicker
					id="new-gallery-shoot-date"
					class="w-full"
					value={shootDate}
					clearable
					onchange={(day) => (shootDate = day)}
				/>
			</div>
			<div class="flex justify-end gap-2">
				<Button variant="outline" onclick={close} disabled={creating}>{m.common_cancel()}</Button>
				<Button type="submit" disabled={creating}>
					{creating ? m.new_gallery_creating() : m.new_gallery_create()}
				</Button>
			</div>
		</form>
	{/snippet}
</Dialog>
