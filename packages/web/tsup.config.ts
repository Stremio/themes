import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/index.ts'],
    target: 'es5',
    format: ['esm', 'cjs'],
    splitting: true,
    clean: true,
    dts: true,
});