import { existsSync } from 'node:fs';
import { cp, glob, readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/index.ts'],
    target: 'es5',
    format: ['esm', 'cjs'],
    splitting: true,
    clean: true,
    dts: true,
    onSuccess: async () => {
        if (!existsSync('../../src/assets')) return;
        await cp('../../src/assets', 'dist/assets', { recursive: true });
        for await (const logo of glob('dist/assets/*/logo.svg')) {
            const png = new Resvg(await readFile(logo)).render().asPng();
            await writeFile(logo.replace(/\.svg$/, '.png'), png);
        }
    },
});
