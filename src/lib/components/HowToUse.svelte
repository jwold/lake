<script lang="ts">
	import { Sparkles, Download, BookOpen } from 'lucide-svelte';
</script>

<section class="py-16 border-t border-[var(--color-border)]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-semibold mb-4">How to Use RSS</h2>
			<p class="text-[var(--color-text-light)] text-lg max-w-2xl mx-auto">
				Get started with RSS in three simple steps
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
			<!-- Step 1 -->
			<div class="text-center">
				<div class="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg">
					<Sparkles class="w-8 h-8 text-white" />
				</div>
				<h3 class="text-xl font-semibold mb-3">1. Pick Your Topics</h3>
				<p class="text-[var(--color-text-light)]">
					Browse our curated collection and select the feeds that match your interests. Choose from categories like technology, design, business, and more.
				</p>
			</div>

			<!-- Step 2 -->
			<div class="text-center">
				<div class="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg">
					<Download class="w-8 h-8 text-white" />
				</div>
				<h3 class="text-xl font-semibold mb-3">2. Download Your List</h3>
				<p class="text-[var(--color-text-light)]">
					Export your custom selection as an OPML file. This standardized format works with all major RSS readers and makes setup a breeze.
				</p>
			</div>

			<!-- Step 3 -->
			<div class="text-center">
				<div class="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg">
					<BookOpen class="w-8 h-8 text-white" />
				</div>
				<h3 class="text-xl font-semibold mb-3">3. Import to Reader</h3>
				<p class="text-[var(--color-text-light)]">
					Open your preferred RSS reader and import the OPML file. Your selected feeds will be organized and ready to read immediately.
				</p>
			</div>
		</div>

		<!-- Explanation Box -->
		<div class="bg-[var(--color-bg-alt)] border border-[var(--color-border)] rounded-lg p-8 max-w-3xl mx-auto">
			<h4 class="text-lg font-semibold mb-3">What is RSS?</h4>
			<p class="text-[var(--color-text-light)] mb-4">
				RSS (Really Simple Syndication) is a web feed that allows you to access updates to websites in a standardized format. Instead of visiting multiple sites daily, RSS brings all your favorite content to one place.
			</p>
			<p class="text-[var(--color-text-light)]">
				With an RSS reader, you control your content consumption without algorithms, tracking, or distractions. It's the original, privacy-friendly way to stay informed.
			</p>
		</div>
	</div>
</section>
