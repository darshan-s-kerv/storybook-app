import type { CSSProperties } from 'react'
import type { elevation, radius } from './tokens'

interface BrandPalette {
	cream: string
	amber: string
	orange: string
	blue: string
	navy: string
}

declare module '@mui/material/styles' {
	interface Theme {
		radius: typeof radius
		elevation: typeof elevation
	}
	interface ThemeOptions {
		radius?: typeof radius
		elevation?: typeof elevation
	}

	interface Palette {
		active: Palette['primary']
		brand: BrandPalette
	}
	interface PaletteOptions {
		active?: PaletteOptions['primary']
		brand?: BrandPalette
	}

	interface TypographyVariants {
		display: CSSProperties
		sectionHeading: CSSProperties
		label: CSSProperties
	}
	interface TypographyVariantsOptions {
		display?: CSSProperties
		sectionHeading?: CSSProperties
		label?: CSSProperties
	}
}

declare module '@mui/material/Typography' {
	interface TypographyPropsVariantOverrides {
		display: true
		sectionHeading: true
		label: true
	}
}

declare module '@mui/material/Button' {
	interface ButtonPropsColorOverrides {
		active: true
	}
}

declare module '@mui/material/IconButton' {
	interface IconButtonPropsColorOverrides {
		active: true
	}
}
