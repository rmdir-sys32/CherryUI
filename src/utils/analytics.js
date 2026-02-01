export const trackCLIEvent = (command, data = {}) => {
    if (!window.gtag) return; // GA not loaded (dev / adblock / offline)

    window.gtag('event', 'cli_command', {
        command_name: command,
        ...data,
        event_category: 'CLI',
        event_label: command,
    });
};
