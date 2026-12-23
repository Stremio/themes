import path from 'node:path';
import { camelCase } from 'change-case';
import parseColor from 'color';
import { createDir, findFiles, toPNG, removeFiles, resolvePath, writeFile } from '../utils.ts';

const rgba = (color: string) => parseColor(color).hexa().replace('#', '0x');

const buildApple = async (definition: YAML, themes: YAML[]) => {
    const target = resolvePath('packages', 'apple');

    const assetsOut = resolvePath(target, 'dist', 'assets');
    await removeFiles(assetsOut);
    await createDir(assetsOut);

    for (const theme of themes) {
        const themeId = theme['manifest'].id;
        const assetsPath = resolvePath('src', 'assets', themeId);
        const assetsFiles = await findFiles(assetsPath, ['png', 'svg']);

        for (const file of assetsFiles) {
            const { name } = path.parse(file);
            const fileBuffer = toPNG(resolvePath(assetsPath, file));
            const filePath = resolvePath(assetsOut, `stremio_${themeId}_${name}.png`);
            await writeFile(filePath, fileBuffer);
        }
    }

    const variables = Object.keys(definition.variables);
    const keys = variables.map((key) => `        case ${camelCase(key)} = "${key}"`).join('\n');
    const entries = themes.map(({ manifest, variables: colors, availability }) => {
        const { id, name, scheme } = manifest;
        const palette = variables
            .map((key) => `                .${camelCase(key)}: ${rgba(colors[key])},`)
            .join('\n');
        const event = availability?.event === 'easter' ? ', easter: true' : '';
        const window = availability ? `.init(from: ${availability.from}, until: ${availability.until}${event})` : 'nil';
        return `        StremioTheme(
            manifest: .init(id: ${JSON.stringify(id)}, name: ${JSON.stringify(name)}, scheme: ${JSON.stringify(scheme)}),
            variables: [
${palette}
            ],
            availability: ${window}
        ),`;
    });

    await writeFile(resolvePath(target, 'Themes.swift'), `extension StremioTheme {
    public enum ColorKey: String, Sendable {
${keys}
    }

    public static let all: [StremioTheme] = [
${entries.join('\n')}
    ]
}
`);
};

export default buildApple;
