import { writeFile, resolvePath, removeFiles, createDir, findFiles, copyFile } from '../utils.ts';

import path from 'node:path';
import { camelCase, pascalCase } from 'change-case';
import parseColor from 'color';

const toColor = (value: string) => {
    const color = parseColor(value);
    return `Color(${color.red()}, ${color.green()}, ${color.blue()}, ${Math.ceil(color.alpha() * 255)})`;
};

const buildAndroid = async (definition: YAML, themes: YAML[]) => {
    console.log('Build for Android...');

    const out = resolvePath('packages', 'android', 'src', 'main', 'com', 'stremio', 'themes');
    await removeFiles(resolvePath(out, 'themes'));
    await createDir(resolvePath(out, 'themes'));
    await removeFiles(resolvePath(out, 'types.d.ts'));

    const assetsOut = resolvePath('packages', 'android', 'src', 'generated', 'assets', 'themes');
    await removeFiles(assetsOut);
    await createDir(assetsOut);

    const buildImports = async () => {
        const imports = themes
            .map((theme) => `import com.stremio.themes.themes.${pascalCase(theme.manifest.id)}`)
            .join('\n');

        const entries = themes
            .map(({ manifest }) => `"${manifest.id}" to Pair("${manifest.name}", ${pascalCase(manifest.id)}())`)
            .join(',\n');

        const file = `
            package com.stremio.themes

            ${imports}

            val THEMES: Map<String, Pair<String, Theme>> = mapOf(
            ${entries}
            )

            val TV_THEMES = THEMES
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
            val availability: Availability? get() = null
            val artwork: Artwork? get() = null
            ${variables}
            }
        `;

        const filePath = resolvePath(out, 'Theme.kt');
        await writeFile(filePath, file);
    };

    const buildThemes = async () => {
        for (const theme of themes) {
            const manifest = theme['manifest'];
            const className = pascalCase(manifest.id);
            const variables = theme['variables'];

            const manifestClass =
                Object.entries(manifest)
                    .map(([key, value]) => `override val ${camelCase(key)}: String = "${value}",`)
                    .join('\n');

            const variablesClass =
                Object.entries(variables)
                    .map(([key, value]) => `override val ${camelCase(key)}: Color = ${toColor(value as string)},`)
                    .join('\n');

            const availability = theme.availability;
            const event = availability?.event === 'easter' ? ', easter = true' : '';
            const window = availability ? `Availability(${availability.from}, ${availability.until}${event})` : null;

            const assetsPath = resolvePath('src', 'assets', manifest.id);
            const assetsFiles = await findFiles(assetsPath, ['png', 'svg']);
            const artwork = assetsFiles
                .map((file) => `${path.parse(file).name} = "file:///android_asset/themes/${manifest.id}/${file}"`)
                .join(', ');

            const file = `
                package com.stremio.themes.themes

                import com.stremio.themes.Artwork
                import com.stremio.themes.Availability
                import com.stremio.themes.Theme
                import androidx.compose.ui.graphics.Color

                data class ${className} (
                ${manifestClass}
                ${window ? `override val availability: Availability = ${window},` : ''}
                ${artwork ? `override val artwork: Artwork = Artwork(${artwork}),` : ''}
                ${variablesClass}
                ) : Theme
            `;

            const filePath = resolvePath(out, 'themes', `${className}.kt`);
            await writeFile(filePath, file);
        }
    };

    const buildAssets = async () => {
        for (const theme of themes) {
            const themeId = theme['manifest'].id;
            const assetsPath = resolvePath('src', 'assets', themeId);
            const assetsFiles = await findFiles(assetsPath, ['png', 'svg']);

            for (const file of assetsFiles) {
                const filePath = resolvePath(assetsOut, themeId, file);
                await createDir(resolvePath(assetsOut, themeId));
                await copyFile(resolvePath(assetsPath, file), filePath);
            }
        }
    };

    await buildImports();
    await buildTypes();
    await buildThemes();
    await buildAssets();
};

export default buildAndroid;
