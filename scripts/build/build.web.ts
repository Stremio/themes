import { writeFile, resolvePath, removeFiles, createDir } from '../utils.ts';

import { kebabCase } from 'change-case';

const buildWeb = async (definition: YAML, themes: YAML[]) => {
    console.log('Build for Web...');

    const out = resolvePath('packages', 'web', 'src');
    await removeFiles(resolvePath(out, 'themes'));
    await createDir(resolvePath(out, 'themes'));

    const manifests = themes.map((theme) => theme['manifest']);

    const buildImports = async () => {
        const imports = manifests
            .map(({ id }) => `import ${id} from './${id}.json'`)
            .join('\n');

        const ids = manifests.map(({ id }) => id).join(',\n');
        const exports = ['export default [', ids, ']'].join('\n');
        const index = [imports, exports].join('\n');

        const themesPath = resolvePath(out, 'themes', 'index.ts');
        await writeFile(themesPath, index);
    };

    const buildTypes = async () => {
        const manifest = Object.keys(definition['manifest'])
            .map((name) => `'${kebabCase(name)}': string`)
            .join(',');
        const variables = Object.keys(definition['variables'])
            .map((name) => `'${kebabCase(name)}': string`)
            .join(',');

        const types = `type Theme = { manifest: { ${manifest} }, variables: { ${variables} } }`;

        const filePath = resolvePath(out, `types.d.ts`);
        await writeFile(filePath, types);
    };

    const buildThemes = async () => {
        for (const theme of themes) {
            const manifest = theme['manifest'];
            const variables = theme['variables'];

            const formattedVariables = Object.fromEntries(
                Object.entries(variables)
                    .map(([key, value]) => [kebabCase(key), value])
            );

            const file = { manifest, variables: formattedVariables };

            const id = manifest['id'];
            const filePath = resolvePath(out, 'themes', `${id}.json`);
            await writeFile(filePath, JSON.stringify(file));
        }
    };

    await buildImports();
    await buildTypes();
    await buildThemes();
};

export default buildWeb;