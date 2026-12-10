export function formatNumber(value: number): string {
	const format = (num: number) => Number(num.toFixed(1)).toString()

	if (Math.abs(value) >= 1_000_000_000) {
		return `${format(value / 1_000_000_000)}B`
	}

	if (Math.abs(value) >= 1_000_000) {
		return `${format(value / 1_000_000)}M`
	}

	if (Math.abs(value) >= 1_000) {
		return `${format(value / 1_000)}K`
	}

	return value.toString()
}
