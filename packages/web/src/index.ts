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

const easterWindow = (date: Date, from: number, until: number) => {
    const year = date.getFullYear();
    const century = Math.floor(year / 100);
    const correction = century - Math.floor(century / 4);
    const cycle = year % 19;
    const moon = (19 * cycle + 15 + correction - Math.floor((8 * century + 13) / 25)) % 30;
    const western = moon - Number(moon === 29 || (moon === 28 && cycle > 10));
    const orthodox = (19 * cycle + 15) % 30 + correction - 2;
    const marchDay = (Date.UTC(year, date.getMonth(), date.getDate()) - Date.UTC(year, 2, 0)) / 86400000;
    return [western, orthodox].some((offset) => {
        const sunday = 28 + offset - (year + Math.floor(year / 4) + offset + 2 - correction) % 7;
        return marchDay >= sunday + from && marchDay <= sunday + until;
    });
};

const toCSS = (theme: Theme) => {
    const properties = Object.entries(theme.variables)
        .filter(([, value]) => typeof value === 'string')
        .map(([key, value]) => `--${key}: ${value};`)
        .join(' ');

    return `:root { ${properties} }`;
};

const list = (themes: Theme[]) => themes.map(({ manifest, variables, availability }) => ({
    manifest,
    seasonal: !!availability,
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
    let activeId = defaultId;
    const available = THEMES.map((theme) => platform === Platform.TV && theme.tv
        ? { ...theme, variables: { ...theme.variables, ...theme.tv } }
        : theme);

    const options = (selectedId = activeId, date = new Date()) => {
        const today = (date.getMonth() + 1) * 100 + date.getDate();
        return list(available.filter(({ manifest, availability }) => {
            if (!availability || manifest.id === selectedId) return true;
            const { from, until } = availability;
            if (availability.event === 'easter') return easterWindow(date, from, until);
            return from <= until ? today >= from && today <= until : today >= from || today <= until;
        })).sort((a, b) => Number(b.seasonal) - Number(a.seasonal));
    };

    const set = (id: string = defaultId) => {
        const theme = available.find(({ manifest }) => manifest.id === id);
        if (!theme) return;

        let style = document.getElementById(STYLESHEET_ID);
        if (!(style instanceof HTMLStyleElement)) {
            style = document.createElement('style');
            style.id = STYLESHEET_ID;
            document.head.appendChild(style);
        }

        style.textContent = toCSS(theme);
        activeId = id;
    };

    set();

    return {
        default: defaultId,
        list: options,
        set,
    };
};

export {
    Platform,
    createThemeManager,
};
