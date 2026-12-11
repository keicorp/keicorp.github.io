// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://keicorp.github.io',
	integrations: [
		starlight({
			title: 'KeiCorp Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/keicorp/keicorp.github.io' }],
			sidebar: [
				{
					label: 'Product Guides',
					items: [{ autogenerate: { directory: 'product-guides' } }],
				},
			],
			lastUpdated: true,
		}),
	],
});

