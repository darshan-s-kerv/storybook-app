import type { Components, Theme } from '@mui/material/styles'
import { buttonClasses } from '@mui/material/Button'
import { colors, elevation, iconSize, interactionColors, radius } from './tokens'

const focusRing = `0 0 0 2px ${colors.white}, 0 0 0 4px ${colors.aquaHue}`

export const components: Components<Theme> = {
	MuiCssBaseline: {
		styleOverrides: {
			body: {
				color: colors.ink,
				backgroundColor: colors.white
			}
		}
	},
	MuiButtonBase: {
		defaultProps: {
			disableRipple: true
		}
	},
	MuiButton: {
		defaultProps: {
			disableElevation: true,
			variant: 'contained',
			color: 'primary'
		},
		styleOverrides: {
			root: ({ theme }) => ({
				borderRadius: radius.pill,
				padding: theme.spacing(1.25, 3),
				minHeight: 44,
				gap: theme.spacing(1),
				transition: theme.transitions.create(
					['background-color', 'box-shadow', 'border-color', 'color'],
					{ duration: theme.transitions.duration.short }
				),
				[`&.${buttonClasses.focusVisible}`]: {
					boxShadow: focusRing
				},
				[`&.${buttonClasses.disabled}`]: {
					color: interactionColors.disabledText
				},
				[`& .${buttonClasses.startIcon}, & .${buttonClasses.endIcon}`]: {
					margin: 0
				},
				[`& .${buttonClasses.startIcon} > *:nth-of-type(1), & .${buttonClasses.endIcon} > *:nth-of-type(1)`]:
					{
						fontSize: 20
					}
			}),
			sizeSmall: ({ theme }) => ({
				padding: theme.spacing(0.75, 2),
				minHeight: 36
			}),
			sizeLarge: ({ theme }) => ({
				padding: theme.spacing(1.5, 4),
				minHeight: 52
			}),
			contained: {
				[`&.${buttonClasses.disabled}`]: {
					backgroundColor: interactionColors.disabledBackground,
					color: interactionColors.disabledText
				},
				[`&.${buttonClasses.loading}`]: {
					color: 'inherit'
				}
			},
			outlined: ({ theme }) => ({
				borderWidth: 2,
				borderColor: colors.purpleHue,
				color: colors.purpleShade,
				backgroundColor: colors.white,
				padding: theme.spacing(1, 2.75),
				'&:hover': {
					borderWidth: 2,
					borderColor: colors.purpleHue,
					backgroundColor: colors.purpleTint,
					boxShadow: elevation.raised
				},
				'&:active': {
					backgroundColor: interactionColors.purpleTintPressed,
					boxShadow: elevation.none
				},
				[`&.${buttonClasses.focusVisible}`]: {
					borderColor: colors.blue,
					boxShadow: `0 0 0 2px ${colors.purpleTint}`
				},
				[`&.${buttonClasses.disabled}`]: {
					borderWidth: 2,
					borderColor: interactionColors.disabledBorder,
					backgroundColor: colors.white
				},
				[`&.${buttonClasses.loading}`]: {
					color: colors.purpleShade
				}
			}),
			text: ({ theme }) => ({
				color: colors.purpleHue,
				fontWeight: 700,
				letterSpacing: '0.04em',
				padding: theme.spacing(0.5, 1),
				minHeight: 32,
				minWidth: 0,
				'&:hover': {
					backgroundColor: 'transparent',
					color: colors.purpleShade
				},
				'&:active': {
					color: interactionColors.aquaText
				},
				[`&.${buttonClasses.focusVisible}`]: {
					boxShadow: `inset 0 0 0 2px ${colors.aquaHue}`
				},
				[`&.${buttonClasses.disabled}`]: {
					color: interactionColors.disabledText
				},
				[`&.${buttonClasses.loading}`]: {
					color: colors.purpleHue
				}
			}),
			loadingIndicator: {
				color: 'inherit'
			}
		},
		variants: [
			{
				props: { variant: 'contained', color: 'primary' },
				style: {
					'&:hover': {
						backgroundColor: interactionColors.purpleHover,
						boxShadow: elevation.raised
					},
					'&:active': {
						backgroundColor: interactionColors.purplePressed,
						boxShadow: elevation.none
					}
				}
			},
			{
				props: { variant: 'contained', color: 'secondary' },
				style: {
					'&:hover': {
						backgroundColor: colors.navy,
						boxShadow: elevation.raised
					},
					'&:active': {
						backgroundColor: colors.black,
						boxShadow: elevation.none
					}
				}
			},
			{
				props: { variant: 'contained', color: 'active' },
				style: {
					color: colors.purpleShade,
					'&:hover': {
						backgroundColor: interactionColors.aquaHover,
						boxShadow: elevation.raised
					},
					'&:active': {
						backgroundColor: interactionColors.aquaPressed,
						boxShadow: elevation.none
					},
					[`&.${buttonClasses.focusVisible}`]: {
						boxShadow: `0 0 0 3px ${interactionColors.aquaHover}`
					}
				}
			}
		]
	},
	MuiIconButton: {
		styleOverrides: {
			root: ({ theme }) => ({
				width: 44,
				height: 44,
				padding: theme.spacing(1.25),
				color: colors.purpleShade,
				backgroundColor: colors.purpleTint,
				border: `1px solid ${interactionColors.border}`,
				'&:hover': {
					backgroundColor: interactionColors.purpleTintPressed
				},
				'&.Mui-focusVisible': {
					boxShadow: focusRing
				},
				'&.Mui-disabled': {
					color: interactionColors.disabledText,
					backgroundColor: interactionColors.disabledBackground
				},
				'& .MuiSvgIcon-root': {
					fontSize: 20
				}
			})
		}
	},
	MuiSvgIcon: {
		styleOverrides: {
			fontSizeMedium: {
				fontSize: iconSize
			}
		}
	},
	MuiCircularProgress: {
		defaultProps: {
			size: 16,
			thickness: 5
		}
	},
	MuiTypography: {
		defaultProps: {
			variantMapping: {
				display: 'h1',
				sectionHeading: 'h2',
				label: 'span'
			}
		}
	},
	MuiPaper: {
		styleOverrides: {
			rounded: {
				borderRadius: radius.lg
			},
			elevation1: {
				boxShadow: elevation.raised
			}
		}
	}
}
