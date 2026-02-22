import { useColorScheme } from './use-color-scheme';

/**
 * useTheme - Custom hook that provides all theme-related values
 * Use this instead of repeating colorScheme logic in every component
 */
export function useTheme() {
    const colorScheme = useColorScheme() ?? 'light';
    const isDark = colorScheme === 'dark';

    return {
        colorScheme,
        isDark,

        // ===== TEXT COLORS =====
        iconBgColor: isDark ? '#ffffff' : '#000000',

    } as const;
}
