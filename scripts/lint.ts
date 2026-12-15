import parseColor from 'color';
import { parseTheme, parseYAML, listFiles, resolvePath } from './utils.ts';

const validateProperty = (key: string, value: any, type: string) => {
    console.log(`\t'${key}': '${value}' as '${type}'`);
    
    if (type === 'string' && typeof value === 'string') {
        return;
    }

    if (type === 'color') {
        try {
            parseColor(value);
            return;
        } catch (e) {}
    }

    throw new Error(`Invalid property '${key}' = '${value}' of type '${type}'`);
};

const validateProperties = (definition: YAML, theme: YAML) => {
    for (const [key, value] of Object.entries(definition)) {
        const entry = theme[key];
        if (!entry) throw new Error(`Missing property '${key}'`);

        if (typeof value === 'object') {
            validateProperties(value, entry);
        } else {
            validateProperty(key, entry, value);
        }
    }
};

const definition = parseYAML(resolvePath('src', 'definition.yaml'));
const files = await listFiles(resolvePath('src', 'themes'));

for (const file of files) {
    const theme = parseTheme(file);
    console.log(`\n${file}:`);

    validateProperties(definition, theme);

    if (theme.platforms === undefined) continue;
    if (!theme.platforms || typeof theme.platforms !== 'object' || Array.isArray(theme.platforms)) {
        throw new Error('Expected a map of platforms');
    }

    for (const [platform, overrides] of Object.entries(theme.platforms)) {
        if (!['theater', 'android', 'android_tv', 'ios', 'tvos'].includes(platform)) {
            throw new Error(`Unknown platform '${platform}'`);
        }
        if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
            throw new Error(`Invalid overrides for '${platform}'`);
        }
        for (const [key, value] of Object.entries(overrides)) {
            if (typeof value !== 'string') throw new Error(`Invalid color for '${platform}.${key}'`);
            validateProperty(key, value, definition.variables[key]);
        }
    }
}

