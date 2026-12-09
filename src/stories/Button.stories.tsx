import Button, { type ButtonProps } from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
	title: 'Atoms/Button',
	component: Button,
	parameters: {
		controls: { include: ['variant', 'color'] }
	},
	render: ({ variant, color }) => (
		<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
			<Button variant={variant} color={color}>
				Default
			</Button>
			<Button variant={variant} color={color} disabled>
				Disabled
			</Button>
			<Button variant={variant} color={color} loading loadingPosition="start">
				Loading
			</Button>
		</Stack>
	)
} satisfies Meta<ButtonProps>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
	args: { variant: 'contained', color: 'primary' }
}

export const Secondary: Story = {
	args: { variant: 'contained', color: 'secondary' }
}

export const TertiaryLink: Story = {
	args: { variant: 'text', color: 'primary' }
}

export const Outlined: Story = {
	args: { variant: 'outlined', color: 'primary' }
}

export const Active: Story = {
	args: { variant: 'contained', color: 'active' }
}
