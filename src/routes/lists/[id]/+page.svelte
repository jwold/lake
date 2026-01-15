<script lang="ts">
	import { page } from '$app/stores';
	import listsData from '$lib/lists.json';
	import { Download, ArrowLeft, User, Rss } from 'lucide-svelte';
	import { goto } from '$app/navigation';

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

	$: listId = $page.params.id;
	$: list = listsData.lists.find(l => l.id === listId);

	// Extract unique tags from feed categories
	$: tags = list ? [...new Set(list.feeds.map(f => f.category).filter(Boolean))] : [];

	function downloadList() {
		if (!list) return;

		const opml = `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>${list.curatorName}'s List</title>
    <dateCreated>${new Date(list.createdAt).toUTCString()}</dateCreated>
  </head>
  <body>
${list.feeds.map(feed => `    <outline type="rss" text="${escapeXml(feed.title)}" xmlUrl="${escapeXml(feed.feedUrl)}" htmlUrl="${escapeXml(feed.url)}" />`).join('\n')}
  </body>
</opml>`;

		const blob = new Blob([opml], { type: 'text/xml' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `${list.curatorName.toLowerCase()}-list.opml`;
		a.click();
		URL.revokeObjectURL(url);
	}

	function escapeXml(unsafe: string): string {
		return unsafe.replace(/[<>&'"]/g, (c) => {
			switch (c) {
				case '<': return '&lt;';
				case '>': return '&gt;';
				case '&': return '&amp;';
				case "'": return '&apos;';
				case '"': return '&quot;';
				default: return c;
			}
		});
	}

	function formatDate(dateString: string): string {
		return new Date(dateString).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>{list ? `${list.curatorName}'s List` : 'List Not Found'} - Lake</title>
	<meta name="description" content={list ? list.description : 'List not found'} />
</svelte:head>

{#if !list}
	<div class="container mx-auto max-w-[1200px] px-6 py-24 text-center">
		<h1 class="text-3xl font-bold mb-4">List not found</h1>
		<p class="text-[var(--color-text-light)] mb-8">The list you're looking for doesn't exist.</p>
		<a href="/" class="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-black bg-white rounded-lg transition-all hover:bg-[#F5F5F5] no-underline">
			← Back to Home
		</a>
	</div>
{:else}

	<!-- Header Section -->
	<section class="bg-black text-white py-16 border-b border-[var(--color-border)]">
		<div class="container mx-auto max-w-[1200px] px-6">
			<a
				href="/"
				class="inline-flex items-center gap-2 text-[var(--color-text-light)] hover:text-white mb-8 no-underline transition-colors"
			>
				<ArrowLeft class="w-4 h-4" />
				Back to Lists
			</a>

			<div class="flex items-start justify-between gap-8">
				<div class="flex-1">
					<div class="flex items-center gap-3 mb-4">
						<User class="w-6 h-6 text-[var(--color-text-light)]" />
						<h1 class="text-4xl md:text-5xl font-bold">{list.curatorName}'s List</h1>
					</div>
					<p class="text-xl text-white/90 mb-6 leading-relaxed">
						{list.description}
					</p>
					<div class="flex items-center gap-4 text-sm text-[var(--color-text-light)]">
						<span>{list.feeds.length} {list.feeds.length === 1 ? 'feed' : 'feeds'}</span>
						<span>•</span>
						<span>Created {formatDate(list.createdAt)}</span>
					</div>
				</div>
				<button
					on:click={downloadList}
					class="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-black bg-white rounded-lg transition-all hover:bg-[#F5F5F5] hover:-translate-y-1"
				>
					<Download class="w-4 h-4" />
					Download OPML
				</button>
			</div>

			<!-- Tags -->
			{#if tags.length > 0}
				<div class="flex flex-wrap gap-2 mt-6">
					{#each tags as tag}
						<span class="text-xs text-[var(--color-text-light)] bg-[var(--color-bg-alt)] px-4 py-2 rounded-full border border-[var(--color-border)]">
							{tag}
						</span>
					{/each}
				</div>
			{/if}
		</div>
	</section>

	<!-- Feeds List -->
	<section class="py-16">
		<div class="container mx-auto max-w-[1200px] px-6">
			<div class="space-y-4">
				{#each list.feeds as feed, index}
					<div class="bg-[#262626] border border-[var(--color-border)] rounded-xl p-6 transition-all hover:border-white">
						<div class="flex items-start justify-between gap-4">
							<div class="flex-1">
								<div class="flex items-start gap-3 mb-3">
									<Rss class="w-5 h-5 text-[var(--color-text-light)] flex-shrink-0 mt-1" />
									<div class="flex-1">
										<h3 class="text-xl font-semibold text-white mb-1">
											<a href={feed.url} target="_blank" rel="noopener noreferrer" class="hover:underline">
												{feed.title}
											</a>
										</h3>
										<p class="text-sm text-[var(--color-text-light)] mb-3">by {feed.author}</p>
										<p class="text-[var(--color-text-light)] leading-relaxed">
											{feed.description}
										</p>
									</div>
								</div>
							</div>
							{#if feed.category}
								<span class="text-xs text-[var(--color-text-light)] bg-[var(--color-bg-alt)] px-3 py-1 rounded-full border border-[var(--color-border)] flex-shrink-0">
									{feed.category}
								</span>
							{/if}
						</div>
						<div class="mt-4 pt-4 border-t border-[var(--color-border)]">
							<a
								href={feed.feedUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="text-sm text-[var(--color-text-light)] hover:text-white font-mono truncate block"
							>
								{feed.feedUrl}
							</a>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>
{/if}
