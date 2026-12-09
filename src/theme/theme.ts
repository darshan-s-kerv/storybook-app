import { createTheme } from '@mui/material/styles'
import { components } from './components'
import { palette } from './palette'
import { elevation, radius, spacingUnit } from './tokens'
import { typography } from './typography'

export const theme = createTheme({
	palette,
	typography,
	spacing: spacingUnit,
	shape: {
		borderRadius: radius.md
	},
	radius,
	elevation,
	components
})
