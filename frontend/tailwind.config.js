import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border) / <alpha-value>)',
                input: 'oklch(var(--input) / <alpha-value>)',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card) / <alpha-value>)',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                },
                sidebar: {
                    DEFAULT: 'oklch(var(--sidebar))',
                    foreground: 'oklch(var(--sidebar-foreground))',
                    primary: 'oklch(var(--sidebar-primary))',
                    'primary-foreground': 'oklch(var(--sidebar-primary-foreground))',
                    accent: 'oklch(var(--sidebar-accent))',
                    'accent-foreground': 'oklch(var(--sidebar-accent-foreground))',
                    border: 'oklch(var(--sidebar-border))',
                    ring: 'oklch(var(--sidebar-ring))'
                },
                jungle: {
                    bg: 'oklch(var(--jungle-bg) / <alpha-value>)',
                    card: 'oklch(var(--jungle-card) / <alpha-value>)',
                    foreground: 'oklch(var(--jungle-foreground) / <alpha-value>)',
                    muted: 'oklch(var(--jungle-muted) / <alpha-value>)',
                    accent: 'oklch(var(--jungle-accent) / <alpha-value>)',
                    glow: 'oklch(var(--jungle-glow) / <alpha-value>)',
                    primary: 'oklch(var(--jungle-primary) / <alpha-value>)',
                    'primary-hover': 'oklch(var(--jungle-primary-hover) / <alpha-value>)',
                    input: 'oklch(var(--jungle-input) / <alpha-value>)',
                    message: 'oklch(var(--jungle-message) / <alpha-value>)'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                'glow-sm': '0 0 15px oklch(var(--primary) / 0.1)',
                'glow-md': '0 0 30px oklch(var(--primary) / 0.15)',
                'glow-lg': '0 0 50px oklch(var(--primary) / 0.2)',
                'jungle': '0 8px 32px oklch(var(--jungle-accent) / 0.15), 0 4px 12px oklch(var(--jungle-accent) / 0.1)',
                'jungle-glow': '0 0 20px oklch(var(--jungle-glow) / 0.25), 0 4px 12px oklch(var(--jungle-accent) / 0.15)',
                'jungle-glow-strong': '0 0 12px oklch(var(--jungle-glow) / 0.6), 0 0 24px oklch(var(--jungle-glow) / 0.3)'
            },
            fontWeight: {
                extralight: '200',
                light: '300'
            },
            letterSpacing: {
                wide: '0.025em',
                wider: '0.05em',
                widest: '0.1em'
            },
            backgroundImage: {
                'jungle-texture': "url('/assets/generated/jungle-background.dim_1920x1080.png')",
                'jungle-portal-texture': "url('/assets/generated/jungle-portal.dim_512x512.png')",
                'home-jungle-bg': "url('/assets/generated/home-jungle-bg.dim_1920x1080.png')",
                'jungle-lianas': "url('/assets/generated/jungle-lianas-overlay.dim_1920x1080.png')",
                'jungle-ferns': "url('/assets/generated/jungle-ferns-frame.dim_512x512.png')"
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'fade-in': {
                    from: { opacity: '0', transform: 'translateY(10px)' },
                    to: { opacity: '1', transform: 'translateY(0)' }
                },
                'fade-out': {
                    from: { opacity: '1', transform: 'translateY(0)' },
                    to: { opacity: '0', transform: 'translateY(10px)' }
                },
                'sway': {
                    '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
                    '50%': { transform: 'translateX(2px) rotate(0.5deg)' }
                },
                'glow-pulse': {
                    '0%, 100%': { opacity: '0.4', filter: 'blur(8px)' },
                    '50%': { opacity: '0.6', filter: 'blur(12px)' }
                },
                'mist-drift': {
                    '0%, 100%': { transform: 'translateX(0) translateY(0)', opacity: '0.3' },
                    '50%': { transform: 'translateX(10px) translateY(-5px)', opacity: '0.5' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                'accordion-up': 'accordion-up 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                'fade-in': 'fade-in 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                'fade-out': 'fade-out 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                'sway': 'sway 4s ease-in-out infinite',
                'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
                'mist-drift': 'mist-drift 8s ease-in-out infinite'
            },
            transitionDuration: {
                '400': '400ms',
                '600': '600ms'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
