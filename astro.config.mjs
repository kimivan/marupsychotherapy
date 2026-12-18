// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
const base = process.env.ASTRO_BASE_PATH || '/';

export default defineConfig({ base });
