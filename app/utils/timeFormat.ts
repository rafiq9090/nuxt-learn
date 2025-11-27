export function formartTime(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    };
    const date = new Date(dateString);
    return date.toLocaleTimeString(undefined, options);
}