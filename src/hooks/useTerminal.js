import { useCallback, useEffect, useRef, useState } from 'react';
import { handleSessionCommand } from '../utils/sessionCommandHandling';

// const history = {
//     id: Date.now().toString(),
//     command: cmdText,
//     timestamp: new Date(),
//     response: "" , // Will be filled
// }

export const useTerminal = () => {
    const [history, setHistory] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [commandIndex, setCommandIndex] = useState(-1);
    const commandHistoryRef = useRef([]);
    const terminalEndRef = useRef(null);

    // Auto-scroll to bottom
    const scrollToBottom = useCallback(() => {
        terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [history, scrollToBottom]);

    const saveToLocal = useCallback(async (cmdText) => {
        // Validate input
        if (!cmdText.trim()) return;

        // Clear input and update command history
        setInput('');
        commandHistoryRef.current.push(cmdText);
        setCommandIndex(-1);

        // Create new history entry with initial state
        const newEntry = {
            id: Date.now().toString(),
            command: cmdText,
            timestamp: new Date(),
            response: {
                success: false,
                output: "Processing...",
                type: "info"
            },
        };

        // Add entry to history and show loading state
        setHistory(prev => [...prev, newEntry]);
        setIsLoading(true);

        try {
            // Execute command via Session storage
            const response = handleSessionCommand(cmdText);

            // Validate response
            if (!response) {
                throw new Error("No response received from command handler");
            }

            // Update history with the response
            setHistory(prev =>
                prev.map(entry =>
                    entry.id === newEntry.id
                        ? {
                            ...entry,
                            response: {
                                success: response.success,
                                output: response.output || "",
                                type: response.type || (response.success ? "success" : "error")
                            }
                        }
                        : entry
                )
            );

        } catch (error) {
            // Handle any errors during command execution
            console.error('Command execution error:', error);

            setHistory(prev =>
                prev.map(entry =>
                    entry.id === newEntry.id
                        ? {
                            ...entry,
                            response: {
                                success: false,
                                output: error.message || "An unexpected error occurred",
                                type: "error"
                            }
                        }
                        : entry
                )
            );
        } finally {
            // Always clear loading state
            setIsLoading(false);
        }

    }, []);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            saveToLocal(input);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (commandHistoryRef.current.length > 0) {
                const newIndex = Math.min(
                    commandIndex + 1,
                    commandHistoryRef.current.length - 1
                );
                setCommandIndex(newIndex);
                setInput(
                    commandHistoryRef.current[
                    commandHistoryRef.current.length - 1 - newIndex
                    ]
                );
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (commandIndex > 0) {
                const newIndex = commandIndex - 1;
                setCommandIndex(newIndex);
                setInput(
                    commandHistoryRef.current[
                    commandHistoryRef.current.length - 1 - newIndex
                    ]
                );
            } else if (commandIndex === 0) {
                setCommandIndex(-1);
                setInput('');
            }
        }
    }, [input, commandIndex, saveToLocal]);

    const clearHistory = useCallback(() => {
        setHistory([]);
        commandHistoryRef.current = [];
        setCommandIndex(-1);
    }, []);

    return {
        history,
        input,
        setInput,
        saveToLocal,
        handleKeyDown,
        isLoading,
        clearHistory,
        terminalEndRef
    };
};
