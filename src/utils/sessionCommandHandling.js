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
     * Delete a key and its TTL from session storage
     * @param {string} key - The key to delete
     * @returns {boolean} - Success status
     */
    delete(key) {
        try {
            sessionStorage.removeItem(this.prefix + key);
            sessionStorage.removeItem(this.prefix + '_ttl_' + key);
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
     * Set a time-to-live for a key
     * @param {string} key - The key
     * @param {number} ttlMs - TTL in milliseconds
     * @returns {boolean} - Success status
     */
    setTTL(key, ttlMs) {
        try {
            const expiryTime = Date.now() + ttlMs;
            sessionStorage.setItem(this.prefix + '_ttl_' + key, expiryTime.toString());
            return true;
        } catch (error) {
            console.error('Failed to set TTL:', error);
            return false;
        }
    }

    /**
     * Get the remaining time-to-live of a key in milliseconds
     * @param {string} key - The key
     * @returns {number} - TTL in ms, -1 if no TTL, -2 if expired/not found
     */
    getRemainingTTL(key) {
        if (!this.exists(key)) {
            return -2;
        }
        const expiryStr = sessionStorage.getItem(this.prefix + '_ttl_' + key);
        if (!expiryStr) {
            return -1;
        }
        const expiryTime = parseInt(expiryStr, 10);
        const remaining = expiryTime - Date.now();
        if (remaining <= 0) {
            // Passive lazy deletion
            this.delete(key);
            return -2;
        }
        return remaining;
    }

    /**
     * Check if key has expired and clean it if so
     * @param {string} key - The key
     * @returns {boolean} - True if key is expired/does not exist
     */
    checkExpired(key) {
        return this.getRemainingTTL(key) === -2;
    }

    /**
     * Get all keys stored with the prefix (ignoring TTL keys and expired keys)
     * @returns {string[]} - Array of keys (without prefix)
     */
    getAllKeys() {
        const keys = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                const suffix = key.substring(this.prefix.length);
                if (!suffix.startsWith('_ttl_')) {
                    // Check expiration on-the-fly
                    if (!this.checkExpired(suffix)) {
                        keys.push(suffix);
                    }
                }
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
            // Also clean up any loose TTL keys
            for (let i = sessionStorage.length - 1; i >= 0; i--) {
                const key = sessionStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    sessionStorage.removeItem(key);
                }
            }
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
 * Handle SET command - Store a key-value pair with optional EX/PX expiration
 * @param {string[]} cmd_list - Command array [command, key, value, option, expiry]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionSet = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length !== 3 && cmd_list.length !== 5) {
        return new ResponseStatus(
            false,
            `Expected 2 or 4 arguments, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();
    const value = cmd_list[2]?.trim();

    // Validate key and value
    if (!key || !value) {
        return new ResponseStatus(false, "Invalid key or value", "error");
    }

    let ttlMs = null;
    if (cmd_list.length === 5) {
        const option = cmd_list[3]?.toUpperCase();
        const expiryValStr = cmd_list[4];
        const expiryVal = parseInt(expiryValStr, 10);

        if (isNaN(expiryVal) || expiryVal <= 0) {
            return new ResponseStatus(false, "ERR value is not an integer or out of range", "error");
        }

        if (option === 'EX') {
            ttlMs = expiryVal * 1000;
        } else if (option === 'PX') {
            ttlMs = expiryVal;
        } else {
            return new ResponseStatus(false, "ERR syntax error", "error");
        }
    }

    // Store in session storage
    const success = storage.set(key, value);

    if (!success) {
        return new ResponseStatus(false, "Failed to store value", "error");
    }

    if (ttlMs !== null) {
        storage.setTTL(key, ttlMs);
    } else {
        // If there was a previous TTL, clear it when key is overwritten
        sessionStorage.removeItem(storage.prefix + '_ttl_' + key);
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

    // Lazy expiration cleanup
    if (storage.checkExpired(key)) {
        return new ResponseStatus(false, "(nil)", "error");
    }

    // Retrieve from session storage
    const value = storage.get(key);

    if (value === null) {
        return new ResponseStatus(false, "(nil)", "error");
    }

    return new ResponseStatus(true, value, "success");
};

/**
 * Handle DEL command - Delete keys from session storage
 * @param {string[]} cmd_list - Command array [command, key1, key2, ...]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionDel = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length < 2) {
        return new ResponseStatus(
            false,
            `Expected at least 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    let deletedCount = 0;
    for (let i = 1; i < cmd_list.length; i++) {
        const key = cmd_list[i]?.trim();
        if (key) {
            // Lazy check expiration; if not expired and exists, delete
            if (!storage.checkExpired(key) && storage.exists(key)) {
                if (storage.delete(key)) {
                    deletedCount++;
                }
            }
        }
    }

    return new ResponseStatus(true, `(integer) ${deletedCount}`, "success");
};

/**
 * Handle EXISTS command - Check if keys exist in session storage
 * @param {string[]} cmd_list - Command array [command, key1, key2, ...]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionExists = (cmd_list) => {
    // Validate argument count
    if (cmd_list.length < 2) {
        return new ResponseStatus(
            false,
            `Expected at least 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    let existsCount = 0;
    for (let i = 1; i < cmd_list.length; i++) {
        const key = cmd_list[i]?.trim();
        if (key) {
            if (!storage.checkExpired(key) && storage.exists(key)) {
                existsCount++;
            }
        }
    }

    return new ResponseStatus(true, `(integer) ${existsCount}`, "success");
};

/**
 * Handle EXPIRE command - Set key expiration in seconds
 * @param {string[]} cmd_list - Command array [command, key, seconds]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionExpire = (cmd_list) => {
    if (cmd_list.length !== 3) {
        return new ResponseStatus(
            false,
            `Expected 2 arguments, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();
    const secondsStr = cmd_list[2]?.trim();
    const seconds = parseInt(secondsStr, 10);

    if (isNaN(seconds)) {
        return new ResponseStatus(false, "ERR value is not an integer or out of range", "error");
    }

    // If key is already expired or doesn't exist
    if (storage.checkExpired(key) || !storage.exists(key)) {
        return new ResponseStatus(true, "(integer) 0", "success");
    }

    const success = storage.setTTL(key, seconds * 1000);
    if (!success) {
        return new ResponseStatus(false, "Failed to set expiration", "error");
    }

    return new ResponseStatus(true, "(integer) 1", "success");
};

/**
 * Handle TTL command - Retrieve remaining time-to-live in seconds
 * @param {string[]} cmd_list - Command array [command, key]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionTtl = (cmd_list) => {
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const key = cmd_list[1]?.trim();
    const remainingMs = storage.getRemainingTTL(key);

    if (remainingMs === -2) {
        return new ResponseStatus(true, "(integer) -2", "success"); // Key does not exist/is expired
    }
    if (remainingMs === -1) {
        return new ResponseStatus(true, "(integer) -1", "success"); // Key exists but has no associated TTL
    }

    const remainingSeconds = Math.round(remainingMs / 1000);
    return new ResponseStatus(true, `(integer) ${remainingSeconds}`, "success");
};

/**
 * Handle PING command - Check connection
 * @param {string[]} cmd_list - Command array [command, message]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionPing = (cmd_list) => {
    if (cmd_list.length > 2) {
        return new ResponseStatus(
            false,
            `Expected at most 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    if (cmd_list.length === 2) {
        return new ResponseStatus(true, cmd_list[1], "success");
    }

    return new ResponseStatus(true, "PONG", "success");
};

/**
 * Handle ECHO command - Echo back the input message
 * @param {string[]} cmd_list - Command array [command, message]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionEcho = (cmd_list) => {
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    return new ResponseStatus(true, cmd_list[1], "success");
};

/**
 * Handle KEYS command - Get all keys in session storage
 * @param {string[]} cmd_list - Command array [command]
 * @returns {ResponseStatus} - Response status object
 */
export const handleSessionKeys = (cmd_list) => {
    // Get all non-expired keys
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
    'expire': handleSessionExpire,
    'ttl': handleSessionTtl,
    'ping': handleSessionPing,
    'echo': handleSessionEcho,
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
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SET <key> <value> [EX sec] [PX ms] - Store a key with optional TTL
GET <key>                          - Retrieve value for a key
DEL <key> [key2 ...]               - Delete key(s)
EXISTS <key> [key2 ...]            - Check existence of key(s)
EXPIRE <key> <seconds>             - Set timeout on a key
TTL <key>                          - Get remaining time to live
PING [message]                     - Ping the server
ECHO <message>                     - Echo a message
KEYS                               - List all stored keys
CLEAR                              - Clear Terminal
CHERRYPLUCK                        - Clear all session data
HELP                               - Show this help message
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Note: Data is stored in session storage and will 
be cleared when the browser tab is closed.`;

    return new ResponseStatus(true, helpText, "success");
};

// Add help to command registry
SESSION_COMMANDS['help'] = handleSessionHelp;

// Export storage manager for advanced use cases
export { storage as sessionStorageManager };
