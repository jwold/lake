<script lang="ts">
	import listsData from '$lib/lists.json';
	import ListPreview from '$lib/components/ListPreview.svelte';
	import HowToUse from '$lib/components/HowToUse.svelte';
	import RssReaders from '$lib/components/RssReaders.svelte';

	interface Feed {
		title: string;
		author: string;
		url: string;
		feedUrl: string;
		description: string;
		category?: string;
	}

	interface List {
		id: string;
		curatorName: string;
		description: string;
		createdAt: string;
		featured: boolean;
		feeds: Feed[];
	}

	const allLists: List[] = listsData.lists;
	const featuredLists = allLists.filter(list => list.featured);
	const latestLists = [...allLists].sort((a, b) =>
		new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
	).slice(0, 6);
</script>

<svelte:head>
	<title>Lake - Curated Lists from Real People</title>
	<meta name="description" content="Discover hand-picked RSS feed collections from real people. Browse curated lists, download them to your reader, or share your own." />
</svelte:head>

<!-- Hero Section -->
<section class="bg-black text-white py-24 text-center border-b border-[var(--color-border)]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<h1 class="text-5xl md:text-6xl font-bold mb-6 -tracking-tight">
			Curated Lists from Real People
		</h1>
		<p class="text-xl md:text-2xl max-w-[650px] mx-auto mb-12 text-white/90 leading-relaxed">
			Discover hand-picked RSS feed collections from real curators.
			Preview lists and download them to your favorite RSS reader.
		</p>
		<div class="flex flex-col sm:flex-row gap-4 justify-center">
			<a
				href="/lists"
				class="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-black bg-white border-2 border-white rounded-lg transition-all hover:bg-[#F5F5F5] hover:-translate-y-1 no-underline"
			>
				Browse All Lists →
			</a>
		</div>
	</div>
</section>

<!-- Featured Lists Section -->
<section class="py-16" id="lists">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="flex justify-between items-center mb-12">
			<h2 class="text-3xl font-semibold">Featured Lists</h2>
			<a href="/lists" class="text-[var(--color-text-light)] font-medium hover:text-white transition-colors">
				View All →
			</a>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each featuredLists as list}
				<ListPreview {list} previewCount={6} />
			{/each}
		</div>
	</div>
</section>

<!-- How to Use RSS Section -->
<HowToUse />

<!-- RSS Readers Section -->
<RssReaders />

<!-- Latest Lists Section -->
<section class="py-16 bg-[#1a1a1a]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="flex justify-between items-center mb-12">
			<h2 class="text-3xl font-semibold">Latest Lists</h2>
			<a href="/lists" class="text-[var(--color-text-light)] font-medium hover:text-white transition-colors">
				View All →
			</a>
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each latestLists as list}
				<ListPreview {list} previewCount={4} />
			{/each}
		</div>
	</div>
</section>
