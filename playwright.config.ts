import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	testMatch: '**/test.ts',
	use: { baseURL: 'http://127.0.0.1:43571' },
	webServer: {
		command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 43571 --strictPort',
		url: 'http://127.0.0.1:43571'
	}
});
