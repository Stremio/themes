import { glob, readFile, writeFile } from 'node:fs/promises';
import { basename, parse } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { createDir, removeFiles, resolvePath } from '../utils.ts';

const buildDrawables = async (out: string) => {
    await removeFiles(out);
    await createDir(out);

    for await (const file of glob('src/assets/*/*.{png,svg}')) {
        const { dir, name, ext } = parse(file);
        const source = await readFile(file);
        const png = ext === '.svg'
            ? new Resvg(source, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng()
            : source;
        await writeFile(resolvePath(out, `stremio_${basename(dir)}_${name}.png`), png);
    }
};

export default buildDrawables;
