import { Bell } from 'lucide-react'
import { formatNumber } from '../../lib/utils'

interface NotificationProps {
	count: number
}

export const Notification = ({ count }: NotificationProps) => {
	return (
		<button
			className="relative flex size-10 items-center justify-center rounded-full bg-muted"
			aria-label={`Notifications: ${count}`}
		>
			<Bell size={20} />

			{count > 0 && (
				<span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] leading-none text-white">
					{formatNumber(count)}
				</span>
			)}
		</button>
	)
}
