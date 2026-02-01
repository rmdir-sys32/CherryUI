/**
 * Example Usage Guide for Session Storage Commands
 * 
 * This file demonstrates how to use the saveToLocal function
 * with session storage commands in the CherryUI terminal.
 */

// ============================================
// BASIC USAGE EXAMPLES
// ============================================

/**
 * Example 1: Setting and Getting Values
 */
// Set a value
saveToLocal('set username john');
// Response: "OK"

// Get the value
saveToLocal('get username');
// Response: "john"

/**
 * Example 2: Checking if Keys Exist
 */
saveToLocal('set email user@example.com');
saveToLocal('exists email');
// Response: "1" (exists)

saveToLocal('exists nonexistent');
// Response: "0" (doesn't exist)

/**
 * Example 3: Deleting Keys
 */
saveToLocal('set temp temporary_value');
saveToLocal('del temp');
// Response: "1" (deleted successfully)

saveToLocal('del nonexistent');
// Response: "0" (key didn't exist)

/**
 * Example 4: Listing All Keys
 */
saveToLocal('set key1 value1');
saveToLocal('set key2 value2');
saveToLocal('set key3 value3');
saveToLocal('keys');
// Response:
// 1) "key1"
// 2) "key2"
// 3) "key3"

/**
 * Example 5: Getting Help
 */
saveToLocal('help');
// Shows all available commands

/**
 * Example 6: Clearing All Data
 */
saveToLocal('clear');
// Response: "OK" (all session data cleared)

// ============================================
// ERROR HANDLING EXAMPLES
// ============================================

/**
 * Example 7: Invalid Commands
 */
saveToLocal('invalidcommand');
// Response: "Unknown command: invalidcommand. Type 'help' for available commands."

/**
 * Example 8: Wrong Number of Arguments
 */
saveToLocal('set onlykey');
// Response: "Expected 2 arguments, got: 1"

saveToLocal('get');
// Response: "Expected 1 argument, got: 0"

/**
 * Example 9: Getting Non-existent Key
 */
saveToLocal('get nonexistent');
// Response: "(nil)"

// ============================================
// ADVANCED USAGE PATTERNS
// ============================================

/**
 * Example 10: Storing User Session Data
 */
const storeUserSession = () => {
    saveToLocal('set user_id 12345');
    saveToLocal('set user_name "John Doe"');
    saveToLocal('set user_role admin');
    saveToLocal('set session_token abc123xyz');
};

/**
 * Example 11: Retrieving User Session Data
 */
const getUserSession = () => {
    saveToLocal('get user_id');
    saveToLocal('get user_name');
    saveToLocal('get user_role');
    saveToLocal('get session_token');
};

/**
 * Example 12: Cleaning Up Session
 */
const cleanupSession = () => {
    saveToLocal('del user_id');
    saveToLocal('del user_name');
    saveToLocal('del user_role');
    saveToLocal('del session_token');
};

// ============================================
// INTEGRATION WITH COMPONENTS
// ============================================

/**
 * Example 13: Using in a React Component
 */
import { useTerminal } from '../hooks/useTerminal';

function MyComponent() {
    const { saveToLocal, history } = useTerminal();

    const handleStoreData = () => {
        saveToLocal('set mykey myvalue');
    };

    const handleRetrieveData = () => {
        saveToLocal('get mykey');
    };

    return (
        <div>
            <button onClick={handleStoreData}>Store Data</button>
            <button onClick={handleRetrieveData}>Retrieve Data</button>
        </div>
    );
}

// ============================================
// EXTENDING WITH NEW COMMANDS
// ============================================

/**
 * To add a new command to sessionCommandHandling.js:
 * 
 * 1. Create a handler function:
 */
export const handleSessionMyCommand = (cmd_list) => {
    // Validate arguments
    if (cmd_list.length !== 2) {
        return new ResponseStatus(
            false,
            `Expected 1 argument, got: ${cmd_list.length - 1}`,
            "error"
        );
    }

    const arg = cmd_list[1]?.trim();

    // Your logic here
    const result = doSomething(arg);

    return new ResponseStatus(true, result, "success");
};

/**
 * 2. Add to SESSION_COMMANDS registry:
 */
SESSION_COMMANDS['mycommand'] = handleSessionMyCommand;

/**
 * 3. Update help text in handleSessionHelp():
 */
// Add to help text:
// MYCOMMAND <arg>      - Description of what it does

// ============================================
// NOTES
// ============================================

/**
 * - Session storage persists only for the current browser tab/session
 * - Data is cleared when the tab is closed
 * - All commands are case-insensitive
 * - Commands are synchronous (no API calls)
 * - Error handling is built-in for all commands
 * - The response structure follows ResponseStatus format:
 *   { success: boolean, output: string, type: "success"|"error"|"info" }
 */
