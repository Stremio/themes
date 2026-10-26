import { parseYAML, listFiles, resolvePath } from '../utils.ts';

import commandLineArgs from 'command-line-args';
import buildWeb from './build.web.ts';
import buildAndroid from './build.android.ts';

const definition = parseYAML(resolvePath('src', 'definition.yaml'));
const files = await listFiles(resolvePath('src', 'themes'));

const themes = files.map((file) => parseYAML(file));

const options = commandLineArgs([
    { name: 'web', alias: 'w', type: Boolean },
    { name: 'android', alias: 'a', type: Boolean },
]);

if (options.web) await buildWeb(definition, themes);
if (options.android) await buildAndroid(definition, themes);