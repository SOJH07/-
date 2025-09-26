import React, { useState, useEffect } from 'react';

// Define a specific type for the theme to improve type safety.
type Theme = 'light' | 'dark';

// Helper function to determine the initial theme.
// It prioritizes a user-saved theme from localStorage,
// falling back to the system's preferred color scheme.
const getInitialTheme = (): Theme => {
    // Check for a saved theme in localStorage.
    const savedTheme = localStorage.getItem('worldsmith-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
    }
    // If no saved theme, check the system preference.
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const ThemeToggleButton: React.FC = () => {
    // Initialize state with the determined theme.
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    // Effect to apply the theme class to the body whenever the theme changes.
    useEffect(() => {
        const bodyClassList = document.body.classList;
        if (theme === 'dark') {
            bodyClassList.add('dark-theme');
        } else {
            bodyClassList.remove('dark-theme');
        }
    }, [theme]);

    // Effect to listen for changes in the system's color scheme.
    // This will only update the app's theme if the user has NOT made an explicit choice yet.
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        const handleChange = (e: MediaQueryListEvent) => {
            // Only apply system preference if the user hasn't manually toggled the theme.
            if (!localStorage.getItem('worldsmith-theme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        // Clean up the listener when the component unmounts.
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Toggles the theme and persists the user's choice to localStorage.
    const toggleTheme = () => {
        setTheme(prevTheme => {
            const newTheme = prevTheme === 'light' ? 'dark' : 'light';
            // Save the user's preference to localStorage to override system settings.
            localStorage.setItem('worldsmith-theme', newTheme);
            return newTheme;
        });
    };

    return (
        <>
            <button
                className="theme-toggle-button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
                {theme === 'light' ? (
                    // Moon icon for light mode (to switch to dark)
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                ) : (
                    // Sun icon for dark mode (to switch to light)
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                )}
            </button>
            <style>{`
                .theme-toggle-button {
                    position: fixed;
                    top: 1rem;
                    right: 1.5rem;
                    z-index: 1001;
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background-color: var(--color-surface);
                    color: var(--color-text-secondary);
                    border: 1px solid var(--color-border);
                    cursor: pointer;
                    transition: all var(--transition-speed-fast) ease;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                }
                .theme-toggle-button:hover {
                    color: var(--color-text-primary);
                    border-color: var(--color-text-secondary);
                    transform: translateY(-2px) scale(1.05);
                }
                .theme-toggle-button svg {
                    width: 24px;
                    height: 24px;
                }
                @media (max-width: 768px) {
                    .theme-toggle-button {
                        top: 0.75rem;
                        right: 0.75rem;
                    }
                }
            `}</style>
        </>
    );
};

export default ThemeToggleButton;
