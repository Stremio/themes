import { parseTheme, parseYAML, listFiles, resolvePath } from '../utils.ts';

import commandLineArgs from 'command-line-args';
import buildWeb from './build.web.ts';
import buildAndroid from './build.android.ts';
import buildApple from './build.apple.ts';

const definition = parseYAML(resolvePath('src', 'definition.yaml'));
const files = await listFiles(resolvePath('src', 'themes'));

const themes = files.map(parseTheme);

const options = commandLineArgs([
    { name: 'web', alias: 'w', type: Boolean },
    { name: 'android', alias: 'a', type: Boolean },
    { name: 'apple', type: Boolean },
]);

if (options.web) await buildWeb(definition, themes);
if (options.android) await buildAndroid(definition, themes);
if (options.apple) await buildApple(definition, themes);
