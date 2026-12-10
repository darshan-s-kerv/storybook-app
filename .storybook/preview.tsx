import { definePreview } from '@storybook/react-vite'
import { AppThemeProvider } from '../src/theme/AppThemeProvider'
import '../src/index.css'

export default definePreview({
	addons: [],
	decorators: [
		(Story) => (
			<AppThemeProvider>
				<Story />
			</AppThemeProvider>
		)
	],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		}
	}
})
