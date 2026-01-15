<script lang="ts">
	const readers = [
		{
			name: 'Feedly',
			description: 'Beautiful, feature-rich reader with AI-powered organization',
			url: 'https://feedly.com',
			platform: 'Web, iOS, Android'
		},
		{
			name: 'Inoreader',
			description: 'Powerful reader for news enthusiasts with advanced filtering',
			url: 'https://www.inoreader.com',
			platform: 'Web, iOS, Android'
		},
		{
			name: 'NewsBlur',
			description: 'Open-source reader with intelligent training features',
			url: 'https://newsblur.com',
			platform: 'Web, iOS, Android'
		},
		{
			name: 'The Old Reader',
			description: 'Social reader inspired by the original Google Reader',
			url: 'https://theoldreader.com',
			platform: 'Web'
		},
		{
			name: 'Feedbin',
			description: 'Clean, fast reader with newsletter support',
			url: 'https://feedbin.com',
			platform: 'Web, iOS, Android'
		},
		{
			name: 'Feeder',
			description: 'Modern RSS reader with clean design and offline support',
			url: 'https://feeder.co',
			platform: 'Web, iOS, Android'
		}
	];
</script>

<section class="py-16 border-t border-[var(--color-border)]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="text-center mb-12">
			<h2 class="text-3xl font-semibold mb-4">Web-Based RSS Services</h2>
			<p class="text-[var(--color-text-light)] text-lg max-w-2xl mx-auto">
				Access your feeds from any device with these web-based services. Looking for dedicated apps?
				<a href="/apps" class="text-white hover:underline">Check out our apps page</a>
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each readers as reader}
				<a
					href={reader.url}
					target="_blank"
					rel="noopener noreferrer"
					class="block bg-[#262626] border border-[var(--color-border)] rounded-lg p-6 transition-all hover:border-white hover:-translate-y-1 no-underline"
				>
					<h3 class="text-xl font-semibold text-white mb-2">{reader.name}</h3>
					<p class="text-[var(--color-text-light)] text-sm mb-3">{reader.description}</p>
					<div class="text-xs text-[var(--color-text-light)] font-medium">
						{reader.platform}
					</div>
				</a>
			{/each}
		</div>

		<div class="text-center mt-10">
			<p class="text-[var(--color-text-light)]">
				New to RSS readers?
				<a href="/about" class="text-white hover:underline">Learn more about how they work</a>
			</p>
		</div>
	</div>
</section>
