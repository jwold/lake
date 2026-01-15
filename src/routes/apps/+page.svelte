<script lang="ts">
	const apps = [
		{
			name: 'Reeder',
			description: 'Premium native reader for Apple platforms with beautiful design and gesture controls',
			url: 'https://reederapp.com',
			platform: 'macOS, iOS, iPadOS',
			price: 'Paid'
		},
		{
			name: 'NetNewsWire',
			description: 'Free, open-source reader for Apple platforms. Fast, private, and respects your time',
			url: 'https://netnewswire.com',
			platform: 'macOS, iOS, iPadOS',
			price: 'Free'
		},
		{
			name: 'Readkit',
			description: 'Powerful read-later and RSS client with support for multiple services',
			url: 'https://readkit.app',
			platform: 'macOS, iOS',
			price: 'Paid'
		},
		{
			name: 'Unread',
			description: 'Elegant iOS RSS reader with beautiful typography and minimal interface',
			url: 'https://www.goldenhillsoftware.com/unread/',
			platform: 'iOS, iPadOS',
			price: 'Paid'
		},
		{
			name: 'FeedMe',
			description: 'Feature-rich RSS reader for Android with extensive customization options',
			url: 'https://play.google.com/store/apps/details?id=com.seazon.feedme',
			platform: 'Android',
			price: 'Free (with ads)'
		},
		{
			name: 'Read You',
			description: 'Material Design RSS reader for Android with modern interface',
			url: 'https://github.com/Ashinch/ReadYou',
			platform: 'Android',
			price: 'Free & Open Source'
		},
		{
			name: 'Fluent Reader',
			description: 'Cross-platform desktop RSS reader with modern Fluent Design',
			url: 'https://hyliu.me/fluent-reader/',
			platform: 'Windows, macOS, Linux',
			price: 'Free & Open Source'
		},
		{
			name: 'Newsboat',
			description: 'Terminal-based RSS reader for power users who live in the command line',
			url: 'https://newsboat.org',
			platform: 'Linux, macOS, *BSD',
			price: 'Free & Open Source'
		}
	];
</script>

<svelte:head>
	<title>RSS Reader Apps - Lake</title>
	<meta
		name="description"
		content="Dedicated RSS reader applications for iOS, Android, macOS, Windows, and Linux."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="bg-black text-white py-16 text-center border-b border-[var(--color-border)]">
	<div class="container mx-auto max-w-[1200px] px-6">
		<h1 class="text-4xl md:text-5xl font-bold mb-6 -tracking-tight">
			RSS Reader Apps
		</h1>
		<p class="text-lg md:text-xl max-w-[650px] mx-auto text-white/90 leading-relaxed">
			Dedicated applications for reading RSS feeds on your favorite platform.
			These native apps offer offline reading, better performance, and platform-specific features.
		</p>
	</div>
</section>

<!-- Apps Grid -->
<section class="py-16">
	<div class="container mx-auto max-w-[1200px] px-6">
		<div class="mb-8 text-center">
			<p class="text-[var(--color-text-light)]">
				Prefer web-based services?
				<a href="/" class="text-white hover:underline">See our web services page</a>
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each apps as app}
				<a
					href={app.url}
					target="_blank"
					rel="noopener noreferrer"
					class="block bg-[#262626] border border-[var(--color-border)] rounded-lg p-6 transition-all hover:border-white hover:-translate-y-1 no-underline"
				>
					<div class="mb-4">
						<h3 class="text-xl font-semibold text-white mb-2">{app.name}</h3>
						<div class="flex items-center gap-2 text-xs mb-3">
							<span class="text-[var(--color-text-light)] bg-[var(--color-bg-alt)] px-2 py-1 rounded-full">
								{app.platform}
							</span>
							<span class="text-[var(--color-text-light)] bg-[var(--color-bg-alt)] px-2 py-1 rounded-full">
								{app.price}
							</span>
						</div>
					</div>
					<p class="text-[var(--color-text-light)] text-sm leading-relaxed">
						{app.description}
					</p>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Platform Info -->
<section class="py-16 border-t border-[var(--color-border)]">
	<div class="container mx-auto max-w-[800px] px-6">
		<div class="bg-[var(--color-bg-warm)] border border-[var(--color-border)] rounded-2xl p-12">
			<h2 class="text-2xl font-semibold mb-4 text-center">Understanding Apps vs. Services</h2>
			<div class="space-y-4 text-[var(--color-text-light)]">
				<p>
					<strong class="text-white">Native Apps</strong> are applications you install directly on your device (phone, tablet, or computer). They offer offline reading, better performance, and often integrate deeply with your operating system.
				</p>
				<p>
					<strong class="text-white">Web Services</strong> are accessed through your web browser and sync your feeds across all devices. They're platform-independent and don't require installation, but need an internet connection to work.
				</p>
				<p class="text-sm">
					Many native apps can connect to web services, giving you the best of both worlds: native performance with cloud synchronization.
				</p>
			</div>
		</div>
	</div>
</section>
