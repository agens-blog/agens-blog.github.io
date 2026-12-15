// @ts-check

import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import rehypeSidenotes from './src/plugins/rehype-sidenotes.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://agens-blog.github.io',
	integrations: [mdx(), sitemap()],
	// Let the dev server answer requests that arrive through a Dev Tunnels URL.
	server: { allowedHosts: ['.devtunnels.ms'] },
	// `npm run dev:poll` watches files by polling, for machines that have run out of inotify watchers.
	vite: process.env.DEV_POLL ? { server: { watch: { usePolling: true, interval: 300 } } } : {},
	markdown: {
		// $inline$ and $$block$$ math (KaTeX), and footnotes copied into margin sidenotes
		processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, rehypeSidenotes] }),
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},
});
