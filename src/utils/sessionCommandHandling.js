import ResponseStatus from "../classes/ResponseStatus";

// Session storage key prefix to avoid conflicts
const SESSION_PREFIX = 'cherrydb_session_';

class SessionStorageManager {
    constructor(prefix = SESSION_PREFIX) {
        this.prefix = prefix;
    }

    /**
     * Set a key-value pair in session storage
     * @param {string} key - The key to store
     * @param {string} value - The value to store
     * @returns {boolean} - Success status
     */
    set(key, value) {
        try {
            sessionStorage.setItem(this.prefix + key, value);
            return true;
        } catch (error) {
            console.error('Failed to set session storage:', error);
            return false;
        }
    }

    /**
     * Get a value from session storage
     * @param {string} key - The key to retrieve
     * @returns {string|null} - The value or null if not found
     */
    get(key) {
        try {
            return sessionStorage.getItem(this.prefix + key);
        } catch (error) {
            console.error('Failed to get from session storage:', error);
            return null;
        }
    }

    /**
     * Delete a key from session storage
     * @param {string} key - The key to delete
     * @returns {boolean} - Success status
     */
    delete(key) {
        try {
            sessionStorage.removeItem(this.prefix + key);
            return true;
        } catch (error) {
            console.error('Failed to delete from session storage:', error);
            return false;
        }
    }

    /**
     * Check if a key exists in session storage
     * @param {string} key - The key to check
     * @returns {boolean} - True if key exists
     */
    exists(key) {
        return sessionStorage.getItem(this.prefix + key) !== null;
    }

    /**
     * Get all keys stored with the prefix
     * @returns {string[]} - Array of keys (without prefix)
     */
    getAllKeys() {
        const keys = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                keys.push(key.substring(this.prefix.length));
            }
        }
        return keys;
    }

    /**
     * Clear all keys with the prefix
     * @returns {boolean} - Success status
     */
    clear() {
        try {
            const keys = this.getAllKeys();
            keys.forEach(key => this.delete(key));
            return true;
        } catch (error) {
            console.error('Failed to clear session storage:', error);
            return false;
        }
    }
}

// Create a singleton instance
const storage = new SessionStorageManager();

/**
 * Handle SET command - Store a key-value pair in session storage
 * @param {string[]} cmd_list - Command array [command, key, value]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionSet = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length !== 3) {
        return new ResponseStatus(
            false,
            `Expected 2 arguments, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();
    const value = cmd_list[2]?.trim();

    // Validate key and value
    if (!key || !value) {
        return new ResponseStatus(false, "Invalid key or value", "error");
    }

    // Store in session storage
    const success = storage.set(key, value);

    if (!success) {
        return new ResponseStatus(false, "Failed to store value", "error");
    }

    return new ResponseStatus(true, "OK", "success");
};

/**
 * Handle GET command - Retrieve a value from session storage
 * @param {string[]} cmd_list - Command array [command, key]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionGet = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();

    // Validate key
    if (!key) {
        return new ResponseStatus(false, "Invalid key", "error");
    }

    // Retrieve from session storage
    const value = storage.get(key);

    if (value === null) {
        return new ResponseStatus(false, "(nil)", "error");
    }

    return new ResponseStatus(true, value, "success");
};

/**
 * Handle DEL command - Delete a key from session storage
 * @param {string[]} cmd_list - Command array [command, key]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionDel = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();

    // Validate key
    if (!key) {
        return new ResponseStatus(false, "Invalid key", "error");
    }

    // Check if key exists
    const exists = storage.exists(key);

    if (!exists) {
        return new ResponseStatus(true, "No key to delete", "success");
    }

    // Delete from session storage
    const success = storage.delete(key);

    if (!success) {
        return new ResponseStatus(false, "Failed to delete key", "error");
    }

    return new ResponseStatus(true, "OK", "success");
};

/**
 * Handle EXISTS command - Check if a key exists in session storage
 * @param {string[]} cmd_list - Command array [command, key]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionExists = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();

    // Validate key
    if (!key) {
        return new ResponseStatus(false, "Invalid key", "error");
    }

    // Check if key exists
    const exists = storage.exists(key);

    return new ResponseStatus(true, exists ? "OK" : "NOT OK", "success");
};

/**
 * Handle KEYS command - Get all keys in session storage
 * @param {string[]} cmd_list - Command array [command]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionKeys = (cmd_list) => {
    // Get all keys
    const keys = storage.getAllKeys();

    if (keys.length === 0) {
        return new ResponseStatus(true, "(empty list or set)", "success");
    }

    // Format keys as numbered list
    const formattedKeys = keys.map((key, index) => `${index + 1}) "${key}"`).join('\n');

    return new ResponseStatus(true, formattedKeys, "success");
};

/**
 * Handle CLEAR command - Clear all session storage data
 * @param {string[]} cmd_list - Command array [command]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionClear = (cmd_list) => {

    return new ResponseStatus(true, "OK", "success");
};

export const handleSessionFlushAll = (cmd_list) => {
    const success = storage.clear();
    if (!success) {
        return new ResponseStatus(false, "Failed to clear session storage", "error");
    }

    return new ResponseStatus(true, "OK", "success");
};

/**
 * Command registry - Maps command names to their handler functions
 * Add new commands here to extend functionality
 */
export const SESSION_COMMANDS = {
    'set': handleSessionSet,
    'get': handleSessionGet,
    'del': handleSessionDel,
    'delete': handleSessionDel, // Alias for del
    'exists': handleSessionExists,
    'keys': handleSessionKeys,
    'clear': handleSessionClear,
    'cherrypluck': handleSessionFlushAll, // Alias for clear
};

/**
 * Main command handler - Routes commands to appropriate handlers
 * @param {string} commandString - The full command string
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionCommand = (commandString) => {
    // Parse command string into array
    const cmd_list = commandString.trim().split(/\s+/);

    if (cmd_list.length === 0 || !cmd_list[0]) {
        return new ResponseStatus(false, "Empty command", "error");
    }

    const command = cmd_list[0].toLowerCase();

    // Check if command exists in registry
    const handler = SESSION_COMMANDS[command];

    if (!handler) {
        return new ResponseStatus(
            false,
            `Unknown command: ${command}. Type 'help' for available commands.`,
            "error"
        );
    }

    // Execute command handler
    try {
        return handler(cmd_list);
    } catch (error) {
        console.error('Command execution error:', error);
        return new ResponseStatus(false, "Command execution failed", "error");
    }
};

/**
 * Get help text for session commands
 * @returns {ResponseStatus} - Response status with help text
 */
export const handleSessionHelp = () => {
    const helpText = `Available Session Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SET <key> <value>    - Store a key-value pair
GET <key>            - Retrieve value for a key
DEL <key>            - Delete a key
EXISTS <key>         - Check if a key exists
KEYS                 - List all stored keys
CLEAR                - Clear Terminal
CHERRYPLUCK          - Clear all session data
HELP                 - Show this help message
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Note: Data is stored in session storage and will 
be cleared when the browser tab is closed.`;

    return new ResponseStatus(true, helpText, "success");
};

// Add help to command registry
SESSION_COMMANDS['help'] = handleSessionHelp;

// Export storage manager for advanced use cases
export { storage as sessionStorageManager };
