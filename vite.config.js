import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { adapter } from 'sveltekit-adapter-aws';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({
				stackName: 'sveltekit-adapter-aws-basic-demo'
			})
		})
	]
});
