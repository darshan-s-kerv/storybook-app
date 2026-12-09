import type { TypographyVariantsOptions } from '@mui/material/styles'
import { colors, fontFamilies } from './tokens'

const display = {
	fontFamily: fontFamilies.heading,
	fontWeight: 700,
	fontSize: '3rem',
	lineHeight: 1.2,
	color: colors.purpleShade
}

const sectionHeading = {
	fontFamily: fontFamilies.heading,
	fontWeight: 700,
	fontSize: '1.75rem',
	lineHeight: 1.3,
	color: colors.purpleShade
}

const label = {
	fontFamily: fontFamilies.body,
	fontWeight: 600,
	fontSize: '0.875rem',
	lineHeight: 1.5
}

export const typography: TypographyVariantsOptions = {
	fontFamily: fontFamilies.body,
	htmlFontSize: 16,
	fontSize: 14,
	fontWeightRegular: 400,
	fontWeightMedium: 600,
	fontWeightBold: 700,
	display,
	sectionHeading,
	label,
	h1: display,
	h2: sectionHeading,
	h3: { ...sectionHeading, fontSize: '1.375rem' },
	h4: { ...sectionHeading, fontSize: '1.125rem' },
	body1: {
		fontFamily: fontFamilies.body,
		fontWeight: 400,
		fontSize: '1rem',
		lineHeight: 1.6
	},
	body2: {
		fontFamily: fontFamilies.body,
		fontWeight: 400,
		fontSize: '0.875rem',
		lineHeight: 1.6
	},
	button: {
		...label,
		textTransform: 'none'
	}
}
