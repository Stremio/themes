import themes from './themes';

const DEFAULT = 'blueberry';
const THEMES = themes as Theme[];

const toCSS = (id: string) => {
    const theme = THEMES.find(({ manifest }) => manifest.id === id);
    if (!theme) return '';

    const properties = Object.entries(theme.variables)
        .filter(([, value]) => typeof value === 'string')
        .map(([key, value]) => `--${key}: ${value};`)
        .join(' ');

    return `:root { ${properties} }`;
};

const init = () => {
    const style = document.createElement('style');
    style.id = 'theme';
    style.textContent = toCSS(DEFAULT);
    document.head.appendChild(style);
};

const list = () => themes.map(({ manifest, variables }) => ({
    manifest,
    colors: {
        backgroundPrimary: variables['background-color-primary'],
        backgroundSecondary: variables['background-color-secondary'],
        foreground: variables['foreground-color-primary'],
        surface: variables['surface-background-color'],
        accent: variables['accent-background-color']
    },
}));

const set = (id: string = DEFAULT) => {
    const style = document.getElementById('theme') as HTMLStyleElement;
    if (style) style.textContent = toCSS(id);
};

export {
    DEFAULT,
    init,
    list,
    set,
};