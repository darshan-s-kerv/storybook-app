import type { PaletteOptions } from '@mui/material/styles'
import { colors, interactionColors } from './tokens'

export const palette: PaletteOptions = {
	mode: 'light',
	primary: {
		main: colors.purpleHue,
		light: colors.purpleTint,
		dark: interactionColors.purplePressed,
		contrastText: colors.white
	},
	secondary: {
		main: colors.purpleShade,
		light: colors.navy,
		dark: colors.black,
		contrastText: colors.white
	},
	active: {
		main: colors.aquaHue,
		light: colors.aquaTint,
		dark: colors.aquaShade,
		contrastText: colors.purpleShade
	},
	success: {
		main: colors.success,
		light: colors.successTint,
		contrastText: colors.white
	},
	warning: {
		main: colors.warning,
		light: colors.warningTint,
		contrastText: colors.purpleShade
	},
	error: {
		main: colors.error,
		light: colors.errorTint,
		contrastText: colors.white
	},
	info: {
		main: colors.info,
		light: colors.infoTint,
		contrastText: colors.white
	},
	brand: {
		cream: colors.cream,
		amber: colors.amber,
		orange: colors.orange,
		blue: colors.blue,
		navy: colors.navy
	},
	text: {
		primary: colors.ink,
		secondary: colors.purpleShade,
		disabled: interactionColors.disabledText
	},
	background: {
		default: colors.white,
		paper: colors.white
	},
	action: {
		disabled: interactionColors.disabledText,
		disabledBackground: interactionColors.disabledBackground
	},
	divider: interactionColors.border
}
