<script lang="ts">
	import blogsData from '$lib/blogs.json';
	import setsData from '$lib/sets.json';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { Waves, Download } from 'lucide-svelte';

	interface Blog {
		title: string;
		author: string;
		url: string;
		feedUrl: string;
		description: string;
		featured?: boolean;
	}

	interface Category {
		id: string;
		name: string;
		description: string;
		blogs: Blog[];
	}

	interface Set {
		id: string;
		name: string;
		description: string;
		feeds: string[];
	}

	const categories: Category[] = blogsData.categories;
	const sets: Set[] = setsData.sets;

	// State
	let viewMode = $state<'sets' | 'categories'>('sets');
	let selectedFeeds = $state<Map<string, Set<string>>>(new Map());
	let selectedSets = $state<Set<string>>(new Set());
	let expandedCategories = $state<Set<string>>(new Set());
	let expandedSets = $state<Set<string>>(new Set());
	let searchQuery = $state('');

	let totalSelected = $derived.by(() => {
		let total = 0;
		selectedFeeds.forEach((feeds) => {
			total += feeds.size;
		});
		return total;
	});

	// Initialize all feeds as selected and handle URL params
	onMount(() => {
		const initialSelection = new Map();
		categories.forEach((cat) => {
			initialSelection.set(cat.id, new Set(cat.blogs.map((b) => b.feedUrl)));
		});
		selectedFeeds = initialSelection;

		// Check for category parameter in URL
		const urlParams = new URLSearchParams(window.location.search);
		const categoryParam = urlParams.get('category');
		if (categoryParam) {
			expandedCategories.add(categoryParam);
			expandedCategories = new Set(expandedCategories);
		}
	});

	// Helper functions
	function toggleCategory(categoryId: string) {
		const category = categories.find((c) => c.id === categoryId);
		if (!category) return;

		const selected = selectedFeeds.get(categoryId) || new Set();
		const allSelected = selected.size === category.blogs.length;

		if (allSelected) {
			selectedFeeds.set(categoryId, new Set());
		} else {
			selectedFeeds.set(categoryId, new Set(category.blogs.map((b) => b.feedUrl)));
		}
		selectedFeeds = new Map(selectedFeeds);
	}

	function toggleFeed(categoryId: string, feedUrl: string) {
		const selected = selectedFeeds.get(categoryId) || new Set();
		if (selected.has(feedUrl)) {
			selected.delete(feedUrl);
		} else {
			selected.add(feedUrl);
		}
		selectedFeeds.set(categoryId, selected);
		selectedFeeds = new Map(selectedFeeds);
	}

	function toggleExpanded(categoryId: string) {
		if (expandedCategories.has(categoryId)) {
			expandedCategories.delete(categoryId);
		} else {
			expandedCategories.add(categoryId);
		}
		expandedCategories = new Set(expandedCategories);
	}

	function selectAll() {
		const allSelection = new Map();
		categories.forEach((cat) => {
			allSelection.set(cat.id, new Set(cat.blogs.map((b) => b.feedUrl)));
		});
		selectedFeeds = allSelection;
	}

	function selectNone() {
		selectedFeeds = new Map(categories.map((cat) => [cat.id, new Set()]));
	}

	function selectPopular() {
		const popularSelection = new Map();
		categories.forEach((cat) => {
			popularSelection.set(cat.id, new Set(cat.blogs.slice(0, 3).map((b) => b.feedUrl)));
		});
		selectedFeeds = popularSelection;
	}

	function downloadOPML() {
		const selectedBlogs: Blog[] = [];
		categories.forEach((cat) => {
			const selected = selectedFeeds.get(cat.id) || new Set();
			cat.blogs.forEach((blog) => {
				if (selected.has(blog.feedUrl)) {
					selectedBlogs.push(blog);
				}
			});
		});

		if (selectedBlogs.length === 0) {
			alert('Please select at least one feed');
			return;
		}

		const opml = generateOPML(selectedBlogs);
		const blob = new Blob([opml], { type: 'text/xml' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'custom-feeds.opml';
		a.click();
		URL.revokeObjectURL(url);
	}

	function generateOPML(blogs: Blog[]): string {
		const header = `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>My Custom Feed Collection</title>
  </head>
  <body>`;

		const feeds = blogs
			.map(
				(blog) =>
					`    <outline type="rss" text="${escapeXml(blog.title)}" xmlUrl="${escapeXml(blog.feedUrl)}" htmlUrl="${escapeXml(blog.url)}"/>`
			)
			.join('\n');

		return `${header}\n${feeds}\n  </body>\n</opml>`;
	}

	function escapeXml(str: string): string {
		return str
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&apos;');
	}

	// Get preview feeds
	const previewFeeds = $derived(() => {
		const feeds: (Blog & { categoryName: string })[] = [];
		categories.forEach((cat) => {
			const selected = selectedFeeds.get(cat.id) || new Set();
			cat.blogs.forEach((blog) => {
				if (selected.has(blog.feedUrl)) {
					feeds.push({ ...blog, categoryName: cat.name });
				}
			});
		});
		return feeds;
	});
</script>

<svelte:head>
	<title>Browse Feeds - Lake</title>
	<meta
		name="description"
		content="Browse all RSS feeds - Curated directory of independent blogs and writers."
	/>
</svelte:head>

<!-- Feeds Page Header -->
<div class="sticky top-0 z-40 bg-[var(--color-bg)] border-b border-[var(--color-border)] py-4">
	<div class="container mx-auto max-w-[1400px] px-6">
		<div class="flex items-center gap-6">
			<!-- Logo -->
			<div class="flex items-center gap-2">
				<Waves class="w-6 h-6 text-white" />
				<span class="text-xl font-bold text-white">Lochy Lake</span>
			</div>

			<!-- Search Bar -->
			<div class="flex-1 max-w-[600px]">
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Search feeds..."
					class="w-full px-4 py-2.5 bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg text-white focus:outline-none focus:border-white"
				/>
			</div>

			<!-- Download Button -->
			<button
				onclick={downloadOPML}
				class="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-black bg-white rounded-lg hover:bg-[#F5F5F5] transition-all whitespace-nowrap"
			>
				<Download class="w-4 h-4" />
				Download ({totalSelected} feeds)
			</button>
		</div>
	</div>
</div>

<div class="flex min-h-screen">
	<!-- Sidebar -->
	<aside
		class="sticky top-[64px] hidden md:block w-80 h-[calc(100vh-64px)] border-r border-[var(--color-border)] bg-[var(--color-bg)] overflow-y-auto p-6"
	>
		<h2 class="text-3xl font-bold mb-8">Feed Categories</h2>

		<!-- Categories -->
		<div class="space-y-3">
			{#each categories as category}
				{@const selected = selectedFeeds.get(category.id) || new Set()}
				{@const allSelected = selected.size === category.blogs.length}

				<div
					class="w-full bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-xl p-5 transition-all hover:border-white cursor-pointer"
					onclick={() => toggleExpanded(category.id)}
				>
					<div class="flex items-center justify-between">
						<div class="flex-1">
							<h3 class="text-xl font-semibold text-white mb-1">{category.name}</h3>
							<p class="text-sm text-[var(--color-text-light)]">{category.blogs.length} feeds</p>
						</div>
						<button
							onclick={(e) => {
								e.stopPropagation();
								toggleCategory(category.id);
							}}
							class="w-10 h-10 flex items-center justify-center bg-white rounded-lg hover:bg-[#F5F5F5] transition-all flex-shrink-0"
							aria-label={allSelected ? 'Deselect category' : 'Select category'}
						>
							<span class="text-black text-xl font-bold">{allSelected ? '−' : '+'}</span>
						</button>
					</div>
				</div>
			{/each}
		</div>
	</aside>

	<!-- Main Content -->
	<div class="flex-1 p-8 md:p-12">
		<div class="max-w-5xl mx-auto">
			<div class="text-center mb-12">
				<h2 class="text-3xl font-semibold mb-4">Your Custom Feed Collection</h2>
				<p class="text-[var(--color-text-light)]">
					Preview your selection below. Use the sidebar to add or remove feeds.
				</p>
			</div>

			{#if totalSelected === 0}
				<div class="text-center py-24 text-[var(--color-text-light)]">
					<p class="text-lg mb-2">Select feeds from the sidebar to preview your download.</p>
					<p class="text-sm">Use checkboxes to select entire categories or individual feeds.</p>
				</div>
			{:else}
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{#each previewFeeds() as feed}
						<div class="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg p-4 hover:border-white transition-all">
							<div class="font-semibold text-white mb-1">{feed.title}</div>
							<div class="flex items-center gap-2 text-xs text-[var(--color-text-light)]">
								<span>{feed.author}</span>
								<span>•</span>
								<span class="font-medium">{feed.categoryName}</span>
							</div>
						</div>
					{/each}
				</div>
			{/if}

			<div class="text-center mt-12">
				<p class="text-[var(--color-text-light)]">
					Don't have an RSS reader?
					<a href="/apps" class="text-white hover:underline">Check out our recommendations</a>
				</p>
			</div>
		</div>
	</div>
</div>
