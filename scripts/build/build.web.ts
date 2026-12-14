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

        const types = `type Variables = { ${variables} }
type Theme = { manifest: { ${manifest} }, variables: Variables, tv?: Partial<Variables>, availability?: { from: number, until: number, event?: 'easter' } }`;

        const filePath = resolvePath(out, `types.d.ts`);
        await writeFile(filePath, types);
    };

    const buildThemes = async () => {
        const format = (variables: YAML) => Object.fromEntries(
            Object.entries(variables).map(([key, value]) => [kebabCase(key), value])
        );
        for (const { manifest, variables, platforms, availability } of themes) {
            const file = {
                manifest,
                availability,
                variables: format(variables),
                tv: platforms?.theater && format(platforms.theater),
            };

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
