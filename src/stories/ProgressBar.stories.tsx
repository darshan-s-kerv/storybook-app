import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBar } from '../components/atoms/progress-bar'

const meta = {
	title: 'Atoms/ProgressBar',
	component: ProgressBar,
	tags: ['autodocs']
} satisfies Meta<typeof ProgressBar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
	args: {
		progress: 50
	}
}
