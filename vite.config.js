import { defineConfig } from 'vite';
import cesium from 'vite-plugin-cesium';

export default defineConfig({
	base: '/web-flight-simulator4arso',
	plugins: [cesium()],
});
