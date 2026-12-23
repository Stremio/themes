import path from 'node:path';
import fs from 'node:fs';
import YAML from 'yaml';
import { Resvg } from '@resvg/resvg-js';

const resolvePath = (...filePaths: string[]) => {
    return path.resolve(process.cwd(), ...filePaths);
};

const listFiles = async (dirPath: string) => {
    const files = await fs.promises.readdir(dirPath);
    return files.map((fileName) => path.join(dirPath, fileName));
};

const findFiles = async (dirPath: string, extensions: string[]) => {
    const pattern = extensions.join(',');
    return fs.globSync(`*.{${pattern}}`, { cwd: dirPath });
};

const parseYAML = (filePath: string) => {
    const file = fs.readFileSync(filePath, 'utf8');
    return YAML.parse(file) as YAML;
};

const monthDay = (value: string) => {
    const date = new Date(`2000-${value}T00:00:00Z`);
    if (!/^\d{2}-\d{2}$/.test(value) || !Number.isFinite(date.getTime()) || date.toISOString().slice(5, 10) !== value) {
        throw new Error(`Invalid availability date: ${value}`);
    }
    return Number(value.replace('-', ''));
};

const parseTheme = (filePath: string) => {
    const theme = parseYAML(filePath);
    if (theme.availability !== undefined) {
        const { from, until, event } = theme.availability;
        if (event === undefined) {
            theme.availability = { from: monthDay(from), until: monthDay(until) };
        } else if (event !== 'easter' || !Number.isInteger(from) || !Number.isInteger(until) || from > until) {
            throw new Error(`Invalid event window in ${filePath}`);
        }
    }
    return theme;
};

const toPNG = (filePath: string) => {
    const file = fs.readFileSync(filePath);
    const { ext } = path.parse(filePath);
    return ext === '.svg' ? new Resvg(file, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng() : file;
};

const writeFile = async (filePath: string, data: string | Buffer) => {
    await fs.promises.writeFile(filePath, data, {
        encoding: 'utf-8',
    });
};

const copyFile = async (filePath: string, destPath: string) => {
    await fs.promises.copyFile(filePath, destPath);
};

const removeFiles = async (path: string) => {
    await fs.promises.rm(path, {
        recursive: true,
        force: true,
    });
};

const createDir = async (dirPath: string) => {
    await fs.promises.mkdir(dirPath, {
        recursive: true,
    });
};

export {
    resolvePath,
    listFiles,
    findFiles,
    parseYAML,
    parseTheme,
    toPNG,
    writeFile,
    copyFile,
    removeFiles,
    createDir,
};
