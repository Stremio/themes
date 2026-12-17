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

    if ('platforms' in theme) {
        throw new Error('Remove platform overrides and define shared colors in variables');
    }
}

