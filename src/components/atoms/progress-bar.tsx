import LinearProgress from '@mui/material/LinearProgress'

interface ProgressBarProps {
	progress: number
}

export const ProgressBar = ({ progress = 0 }: ProgressBarProps) => {
	const value = Math.min(100, Math.max(0, progress))

	return (
		<div className="flex items-center gap-1.5">
			<LinearProgress
				variant="determinate"
				value={value}
				className="w-full h-2! rounded-full bg-[#e9ddf5]!"
				classes={{
					bar: 'rounded-full bg-[#00c9b8]!'
				}}
			/>
			<span className="text-xs">{value}%</span>
		</div>
	)
}
