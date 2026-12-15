import { camelCase } from 'change-case';
import parseColor from 'color';
import { resolvePath, writeFile } from '../utils.ts';
import buildDrawables from './build.drawables.ts';

const rgba = (color: string) => parseColor(color).hexa().replace('#', '0x');

const buildApple = async (definition: YAML, themes: YAML[]) => {
    const target = resolvePath('packages', 'apple');
    await buildDrawables(resolvePath(target, 'dist', 'assets'));

    const variables = Object.keys(definition.variables);
    const keys = variables.map((key) => `        case ${camelCase(key)} = "${key}"`).join('\n');
    const entries = themes.map(({ manifest, variables: colors, platforms, availability }) => {
        const { id, name, scheme } = manifest;
        const palette = variables.map((key) => {
            const ios = rgba(platforms?.ios?.[key] ?? colors[key]);
            const tvos = rgba(platforms?.tvos?.[key] ?? colors[key]);
            const value = ios === tvos ? ios : `isTV ? ${tvos} : ${ios}`;
            return `                .${camelCase(key)}: ${value},`;
        }).join('\n');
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

    #if os(tvOS)
    private static let isTV = true
    #else
    private static let isTV = false
    #endif

    public static let all: [StremioTheme] = [
${entries.join('\n')}
    ]
}
`);
};

export default buildApple;
