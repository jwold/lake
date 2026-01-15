<script lang="ts">
	import { Waves } from 'lucide-svelte';
	import { page } from '$app/stores';
</script>

{#if $page.url.pathname !== '/feeds'}
<header class="sticky top-0 z-50 border-b border-[var(--color-border)] bg-black/95 backdrop-blur-md">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="flex items-center justify-between py-4">
			<a href="/" class="flex items-center gap-2 text-2xl font-bold text-white no-underline hover:text-white">
				<Waves class="w-7 h-7" />
				<span>Lake Lochy</span>
			</a>
			<nav>
				<ul class="flex gap-8 list-none items-center">
					<li><a href="/" class="text-[var(--color-text)] font-medium no-underline hover:text-white">Home</a></li>
					<li><a href="/lists" class="text-[var(--color-text)] font-medium no-underline hover:text-white">Browse Lists</a></li>
					<li><a href="/apps" class="text-[var(--color-text)] font-medium no-underline hover:text-white">Apps</a></li>
					<li><a href="/about" class="text-[var(--color-text)] font-medium no-underline hover:text-white">About</a></li>
				</ul>
			</nav>
		</div>
	</div>
</header>
{/if}
