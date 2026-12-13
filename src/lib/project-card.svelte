<script lang="ts">
	import { base } from '$app/paths';
	import type { Project } from './interfaces';

	let { project, index }: { project: Project; index: number } = $props();

	const host = $derived(
		new URL(project.url).host + new URL(project.url).pathname.replace(/\/$/, '')
	);
</script>

<a
	href={project.url}
	target="_blank"
	rel="noopener noreferrer"
	class="card group flex flex-col p-6"
>
	<div aria-hidden="true" class="mb-6 flex items-center justify-between text-xs text-ink-soft">
		<span class="flex items-center gap-3">
			<span>[{String(index + 1).padStart(2, '0')}]</span>
			{#if project.logo}
				<img
					src={base + project.logo}
					alt=""
					width="28"
					height="28"
					class="size-7 object-contain"
					class:logo-mono={project.logoMono}
				/>
			{:else}
				<span
					class="flex size-7 items-center justify-center border border-current font-display text-sm font-bold text-ink"
					>{project.name.charAt(0)}</span
				>
			{/if}
		</span>
		<span class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
			>↗</span
		>
	</div>

	<h2 class="mb-3 font-display text-2xl font-bold tracking-tight">{project.name}</h2>

	<p class="mb-6 flex-grow text-sm leading-relaxed text-ink-soft">{project.desc}</p>

	<p class="accent mb-4 text-xs break-all">{host}</p>

	<div class="flex flex-wrap gap-1.5">
		{#each project.techStack as tech}
			<span class="tag">{tech.toLowerCase()}</span>
		{/each}
	</div>
</a>
