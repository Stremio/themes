import themes from './themes';

enum Platform {
    DESKTOP = 'desktop',
    TV = 'tv',
}

const STYLESHEET_ID = 'theme';

const DEFAULTS: Record<Platform, string> = {
    [Platform.DESKTOP]: 'blueberry',
    [Platform.TV]: 'night',
};

const THEMES = themes as Theme[];

const toCSS = (theme: Theme) => {
    const properties = Object.entries(theme.variables)
        .filter(([, value]) => typeof value === 'string')
        .map(([key, value]) => `--${key}: ${value};`)
        .join(' ');

    return `:root { ${properties} }`;
};

const list = () => THEMES.map(({ manifest, variables }) => ({
    manifest,
    colors: {
        backgroundPrimary: variables['background-color-primary'],
        backgroundSecondary: variables['background-color-secondary'],
        foreground: variables['foreground-color-primary'],
        surface: variables['surface-background-color'],
        accent: variables['accent-background-color'],
    },
}));

const createThemeManager = (platform: Platform) => {
    const defaultId = DEFAULTS[platform];

    const set = (id: string = defaultId) => {
        const theme = THEMES.find(({ manifest }) => manifest.id === id);
        if (!theme) return;

        const existing = document.getElementById(STYLESHEET_ID);
        if (existing instanceof HTMLStyleElement) return existing;

        const style = document.createElement('style');
        style.id = STYLESHEET_ID;
        document.head.appendChild(style);
        style.textContent = toCSS(theme);
    };

    set();

    return {
        default: defaultId,
        list,
        set,
    };
};

export {
    Platform,
    createThemeManager,
};
