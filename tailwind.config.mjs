import defaultTheme from 'tailwindcss/defaultTheme'
/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			fontFamily: {
        sans: ['Inter', 'system-ui', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', 'Menlo', ...defaultTheme.fontFamily.mono],
      },
			colors: {
				"primary": "#10B981",
				"secondary": "#059669",
				"accent": "#34D399",
				"sage": {
					50: "#F0FDF4",
					100: "#DCFCE7",
					200: "#BBF7D0",
					300: "#86EFAC",
					400: "#4ADE80",
					500: "#22C55E",
					600: "#16A34A",
					700: "#15803D",
					800: "#166534",
					900: "#14532D"
				},
				"neutral": {
					50: "#FAFAFA",
					100: "#F5F5F5",
					200: "#E5E5E5",
					300: "#D4D4D4",
					400: "#A3A3A3",
					500: "#737373",
					600: "#525252",
					700: "#404040",
					800: "#262626",
					900: "#171717"
				}
			},
			animation: {
				'fade-in': 'fadeIn 0.6s ease-out',
				'slide-up': 'slideUp 0.8s ease-out',
				'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
				'glow': 'glow 2s ease-in-out infinite alternate',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				slideUp: {
					'0%': { opacity: '0', transform: 'translateY(40px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				bounceGentle: {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				glow: {
					'0%': { boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' },
					'100%': { boxShadow: '0 0 40px rgba(16, 185, 129, 0.6)' }
				}
			}
		},
	},
	plugins: [],
}
