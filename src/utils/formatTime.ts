export function formatTime(date: Date = new Date()): string {
	return date.toISOString();
}

export function formatDate(date: Date = new Date()): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

export function formatTimestamp(date: Date = new Date()): string {
	return date.toLocaleString('en-US', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12: false
	});
}

export function getLogFileName(date: Date = new Date()): string {
	return `bot-${formatDate(date)}.log`;
}
