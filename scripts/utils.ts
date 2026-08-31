import path from 'node:path';
import fs from 'node:fs';
import YAML from 'yaml';

const resolvePath = (...filePaths: string[]) => {
    return path.resolve(process.cwd(), ...filePaths);
};

const listFiles = async (dirPath: string) => {
    const files = await fs.promises.readdir(dirPath);
    return files.map((fileName) => path.join(dirPath, fileName));
};

const parseYAML = (filePath: string) => {
    const file = fs.readFileSync(filePath, 'utf8');
    return YAML.parse(file) as YAML;
};

const writeFile = async (filePath: string, data: string) => {
    await fs.promises.writeFile(filePath, data, {
        encoding: 'utf-8',
    });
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
    parseYAML,
    writeFile,
    removeFiles,
    createDir,
};