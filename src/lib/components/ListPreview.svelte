<script lang="ts">
	import { Download, User } from 'lucide-svelte';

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

	export let list: List;
	export let previewCount = 6;

	const previewFeeds = list.feeds.slice(0, previewCount);
	const remainingCount = Math.max(0, list.feeds.length - previewCount);

	// Extract unique tags from feed categories
	const tags = [...new Set(list.feeds.map(f => f.category).filter(Boolean))];

	// Generate OPML for download
	function downloadList(event: MouseEvent) {
		event.stopPropagation();
		event.preventDefault();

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
</script>

<a href={`/lists/${list.id}`} class="block bg-[#262626] border border-[var(--color-border)] rounded-xl p-6 transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_-3px_rgba(255,255,255,0.08)] hover:border-white no-underline">
	<!-- Header -->
	<div class="flex items-start justify-between mb-4">
		<div class="flex-1">
			<div class="flex items-center gap-2 mb-2">
				<User class="w-4 h-4 text-[var(--color-text-light)]" />
				<h3 class="text-2xl font-semibold text-white">{list.curatorName}'s List</h3>
			</div>
			<p class="text-sm text-[var(--color-text-light)] leading-relaxed mb-3">
				{list.description}
			</p>
		</div>
	</div>

	<!-- Tags -->
	{#if tags.length > 0}
		<div class="flex flex-wrap gap-2 mb-4">
			{#each tags as tag}
				<span class="text-xs text-[var(--color-text-light)] bg-[var(--color-bg-alt)] px-3 py-1 rounded-full">
					{tag}
				</span>
			{/each}
		</div>
	{/if}

	<!-- Feed Preview -->
	<div class="space-y-3 mb-4">
		{#each previewFeeds as feed}
			<div class="border-l-2 border-[var(--color-border)] pl-3 py-1">
				<div class="flex items-baseline gap-2">
					<h4 class="text-sm font-medium text-white">{feed.title}</h4>
					<span class="text-xs text-[var(--color-text-light)]">by {feed.author}</span>
				</div>
				<p class="text-xs text-[var(--color-text-light)] mt-1 line-clamp-1">
					{feed.description}
				</p>
			</div>
		{/each}
	</div>

	<!-- Footer -->
	<div class="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
		<div class="flex items-center gap-4">
			<span class="text-sm text-[var(--color-text-light)]">
				{list.feeds.length} {list.feeds.length === 1 ? 'feed' : 'feeds'}
			</span>
			{#if remainingCount > 0}
				<span class="text-sm text-white font-medium">
					+{remainingCount} more
				</span>
			{/if}
		</div>
		<button
			on:click={downloadList}
			class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[var(--color-bg-alt)] rounded-lg transition-all hover:bg-[#404040] border border-[var(--color-border)] hover:border-white"
			aria-label="Download {list.curatorName}'s list as OPML"
		>
			<Download class="w-4 h-4" />
			Download
		</button>
	</div>
</a>
