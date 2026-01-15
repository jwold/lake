<script lang="ts">
	import listsData from '$lib/lists.json';
	import ListPreview from '$lib/components/ListPreview.svelte';
	import { Filter, SortAsc } from 'lucide-svelte';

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

	// Extract all unique tags from all lists
	const allTags = [...new Set(
		allLists.flatMap(list =>
			list.feeds.map(f => f.category).filter(Boolean)
		)
	)].sort();

	// State
	let selectedTag = 'all';
	let sortBy: 'newest' | 'oldest' | 'most-feeds' | 'least-feeds' = 'newest';
	let searchQuery = '';

	// Computed filtered and sorted lists
	$: filteredLists = allLists.filter(list => {
		// Filter by tag
		const tagMatch = selectedTag === 'all' ||
			list.feeds.some(feed => feed.category === selectedTag);

		// Filter by search query
		const searchMatch = searchQuery === '' ||
			list.curatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
			list.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
			list.feeds.some(feed =>
				feed.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				feed.author.toLowerCase().includes(searchQuery.toLowerCase())
			);

		return tagMatch && searchMatch;
	}).sort((a, b) => {
		switch (sortBy) {
			case 'newest':
				return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
			case 'oldest':
				return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
			case 'most-feeds':
				return b.feeds.length - a.feeds.length;
			case 'least-feeds':
				return a.feeds.length - b.feeds.length;
			default:
				return 0;
		}
	});
</script>

<svelte:head>
	<title>Browse Lists - Lake</title>
	<meta name="description" content="Browse curated RSS feed collections from real people. Filter by topic and discover your next favorite feeds." />
</svelte:head>

<!-- Hero Section -->
<section class="bg-black text-white py-16 border-b border-[var(--color-border)]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<h1 class="text-4xl md:text-5xl font-bold mb-4">Browse Lists</h1>
		<p class="text-xl text-white/90 max-w-[650px]">
			Discover hand-picked RSS feed collections from real people
		</p>
	</div>
</section>

<!-- Controls Section -->
<section class="py-8 bg-[#1a1a1a] border-b border-[var(--color-border)] sticky top-0 z-40 backdrop-blur-md bg-[#1a1a1a]/95">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
			<!-- Search -->
			<div class="w-full lg:w-96">
				<input
					type="text"
					placeholder="Search lists, curators, or feeds..."
					bind:value={searchQuery}
					class="w-full px-4 py-2.5 border border-[var(--color-border)] bg-[var(--color-bg-alt)] text-white rounded-lg focus:outline-none focus:border-white transition-colors text-sm"
				/>
			</div>

			<div class="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
				<!-- Sort By -->
				<div class="flex items-center gap-2">
					<SortAsc class="w-4 h-4 text-[var(--color-text-light)]" />
					<select
						bind:value={sortBy}
						class="px-4 py-2.5 border border-[var(--color-border)] bg-[var(--color-bg-alt)] text-white rounded-lg focus:outline-none focus:border-white transition-colors text-sm cursor-pointer"
					>
						<option value="newest">Newest First</option>
						<option value="oldest">Oldest First</option>
						<option value="most-feeds">Most Feeds</option>
						<option value="least-feeds">Fewest Feeds</option>
					</select>
				</div>

				<!-- Results count -->
				<div class="flex items-center px-4 py-2.5 text-sm text-[var(--color-text-light)]">
					{filteredLists.length} {filteredLists.length === 1 ? 'list' : 'lists'}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Main Content -->
<section class="py-8">
	<div class="container mx-auto max-w-[1400px] px-6">
		<div class="flex flex-col lg:flex-row gap-8">
			<!-- Sidebar Filters -->
			<aside class="w-full lg:w-64 flex-shrink-0">
				<div class="bg-[#262626] border border-[var(--color-border)] rounded-xl p-6 sticky top-32">
					<div class="flex items-center gap-2 mb-4">
						<Filter class="w-4 h-4 text-[var(--color-text-light)]" />
						<h3 class="text-lg font-semibold text-white">Filter by Tag</h3>
					</div>
					<div class="space-y-2">
						<button
							on:click={() => selectedTag = 'all'}
							class="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm {selectedTag === 'all' ? 'bg-white text-black font-medium' : 'text-[var(--color-text-light)] hover:text-white hover:bg-[var(--color-bg-alt)]'}"
						>
							All Lists
							<span class="float-right text-xs opacity-70">{allLists.length}</span>
						</button>
						{#each allTags as tag}
							{@const count = allLists.filter(list => list.feeds.some(f => f.category === tag)).length}
							<button
								on:click={() => selectedTag = tag}
								class="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm {selectedTag === tag ? 'bg-white text-black font-medium' : 'text-[var(--color-text-light)] hover:text-white hover:bg-[var(--color-bg-alt)]'}"
							>
								{tag}
								<span class="float-right text-xs opacity-70">{count}</span>
							</button>
						{/each}
					</div>
				</div>
			</aside>

			<!-- Lists Grid -->
			<main class="flex-1">
				{#if filteredLists.length === 0}
					<div class="text-center py-16">
						<p class="text-xl text-[var(--color-text-light)] mb-4">No lists found</p>
						<p class="text-sm text-[var(--color-text-light)]">Try adjusting your filters or search query</p>
						<button
							on:click={() => { selectedTag = 'all'; searchQuery = ''; }}
							class="mt-6 px-6 py-3 text-sm font-semibold text-black bg-white rounded-lg transition-all hover:bg-[#F5F5F5]"
						>
							Clear Filters
						</button>
					</div>
				{:else}
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						{#each filteredLists as list (list.id)}
							<ListPreview {list} previewCount={6} />
						{/each}
					</div>
				{/if}
			</main>
		</div>
	</div>
</section>
