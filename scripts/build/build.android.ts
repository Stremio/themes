import { writeFile, resolvePath, removeFiles, createDir } from '../utils.ts';
import buildDrawables from './build.drawables.ts';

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

    const buildImports = async () => {
        const imports = themes
            .map((theme) => `import com.stremio.themes.themes.${pascalCase(theme.manifest.id)}`)
            .join('\n');

        const entries = (platform: string) => themes.map(({ manifest, platforms }) => {
            const args = Object.entries(platforms?.[platform] ?? {})
                .map(([key, value]) => `${camelCase(key)} = ${toColor(value as string)}`)
                .join(', ');
            return `"${manifest.id}" to Pair("${manifest.name}", ${pascalCase(manifest.id)}(${args}))`;
        }).join(',\n');

        const file = `
            package com.stremio.themes

            import androidx.compose.ui.graphics.Color
            ${imports}

            val THEMES: Map<String, Pair<String, Theme>> = mapOf(
            ${entries('android')}
            )

            val TV_THEMES: Map<String, Pair<String, Theme>> = mapOf(
            ${entries('android_tv')}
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
            val availability: Availability? get() = null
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
            const file = `
                package com.stremio.themes.themes

                import com.stremio.themes.Availability
                import com.stremio.themes.Theme
                import androidx.compose.ui.graphics.Color

                data class ${className} (
                ${manifestClass}
                ${window ? `override val availability: Availability = ${window},` : ''}
                ${variablesClass}
                ) : Theme
            `;

            const filePath = resolvePath(out, 'themes', `${className}.kt`);
            await writeFile(filePath, file);
        }
    };

    await buildImports();
    await buildTypes();
    await buildThemes();
    await buildDrawables(resolvePath('packages', 'android', 'src', 'generated', 'res', 'drawable-nodpi'));
};

export default buildAndroid;
