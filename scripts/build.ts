import { parseYAML, listFiles, writeFile, resolvePath, removeFiles, createDir } from './utils.ts';
import { camelCase, kebabCase } from 'change-case';
import parseColor from 'color';
import commandLineArgs from 'command-line-args';

const definition = parseYAML(resolvePath('src', 'definition.yaml'));
const files = await listFiles(resolvePath('src', 'themes'));

const themes = files.map((file) => parseYAML(file));
const manifests = themes.map((theme) => theme['manifest']);

const buildWeb = async () => {
    console.log('Build for Web...');

    const out = resolvePath('packages', 'web', 'src');
    await removeFiles(resolvePath(out, 'themes'));
    await createDir(resolvePath(out, 'themes'));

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

const buildAndroid = async () => {
    console.log('Build for Android...');

    const out = resolvePath('packages', 'android', 'src', 'main', 'com', 'stremio', 'themes');
    await removeFiles(resolvePath(out, 'themes'));
    await createDir(resolvePath(out, 'themes'));
    await removeFiles(resolvePath(out, 'types.d.ts'));

    const buildImports = async () => {
        const imports = themes
            .map((theme) => `import com.stremio.themes.themes.${theme.manifest.name}`)
            .join('\n');

        const exports = themes
            .map((theme) => `"${theme.manifest.id}" to Pair("${theme.manifest.name}", { ${theme.manifest.name}() }) `);

        const file = `
            package com.stremio.themes

            ${imports}

            val THEMES: Map<String, Pair<String, () -> Theme>> = mapOf(
            ${exports}
            )
        `;

        const filePath = resolvePath(out, 'Themes.kt');
        await writeFile(filePath, file);
    };

    const buildTypes = async () => {
        const manifest = Object.keys(definition['manifest'])
            .map((name) => `val ${camelCase(name)}: String`)
            .join('\n');

        const variables = Object.keys(definition['variables'])
            .map((name) => `val ${camelCase(name)}: Color`)
            .join('\n');

        const file = `
            package com.stremio.themes

            import androidx.compose.ui.graphics.Color

            interface Theme {
            ${manifest}
            ${variables}
            }
        `;

        const filePath = resolvePath(out, 'Theme.kt');
        await writeFile(filePath, file);
    };

    const buildThemes = async () => {
        for (const theme of themes) {
            const manifest = theme['manifest'];
            const variables = theme['variables'];

            const manifestClass =
                Object.entries(manifest)
                    .map(([key, value]) => `override val ${camelCase(key)}: String = "${value}",`)
                    .join('\n');

            const variablesClass =
                Object.entries(variables)
                    .map(([key, value]) => {
                        const color = parseColor(value as string);
                        const androidRgba = `${color.red()}, ${color.green()}, ${color.blue()}, ${Math.ceil(color.alpha() * 255)}`;
                        return `override val ${camelCase(key)}: Color = Color(${androidRgba}),`;
                    })
                    .join('\n');

            const file = `
                package com.stremio.themes.themes

                import com.stremio.themes.Theme
                import androidx.compose.ui.graphics.Color

                data class ${manifest.name} (
                ${manifestClass}
                ${variablesClass}
                ) : Theme
            `;

            const filePath = resolvePath(out, 'themes', `${manifest.name}.kt`);
            await writeFile(filePath, file);
        }
    };

    await buildImports();
    await buildTypes();
    await buildThemes();
};

const options = commandLineArgs([
    { name: 'web', alias: 'w', type: Boolean },
    { name: 'android', alias: 'a', type: Boolean },
]);

if (options.web) await buildWeb();
if (options.android)await buildAndroid();