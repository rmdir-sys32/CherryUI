import { useCallback, useEffect, useRef, useState } from 'react';
import { trackCLIEvent } from '../utils/analytics';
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
        terminalEndRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'nearest'
        });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [history, scrollToBottom]);

    const saveToLocal = useCallback(async (cmdText) => {
        if (!cmdText.trim()) return;

        setInput('');
        commandHistoryRef.current.push(cmdText);
        setCommandIndex(-1);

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

        setHistory(prev => [...prev, newEntry]);
        setIsLoading(true);

        const start = performance.now();   // 🔥 performance tracking

        try {
            const response = handleSessionCommand(cmdText);

            if (!response) {
                throw new Error("No response received from command handler");
            }

            const normalized = cmdText.trim().toLowerCase();
            const cmd = normalized.split(" ")[0];

            const duration = performance.now() - start;

            // 🔥 GLOBAL CLI TRACKING
            trackCLIEvent(cmd, {
                success: response.success,
                length: cmdText.length,
                time_ms: Math.round(duration),
                type: response.type || "unknown"
            });

            // 🔥 COMMAND-SPECIFIC TRACKING
            if (cmd === "set") {
                const [, key] = normalized.split(" ");
                trackCLIEvent("set", { key: key || "unknown", success: response.success });
            }

            if (cmd === "get") {
                const [, key] = normalized.split(" ");
                trackCLIEvent("get", { key: key || "unknown", found: response.success });
            }

            if (cmd === "clear" || cmd === "flushall") {
                trackCLIEvent("clear", { ui_cleared: true, storage_cleared: true });

                // 🧹 CLEAR TERMINAL UI
                setHistory([]);
                commandHistoryRef.current = [];
                setCommandIndex(-1);
                setIsLoading(false);
                return;
            }

            // Normal response update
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
            console.error('Command execution error:', error);

            trackCLIEvent("cli_error", {
                message: error.message || "unknown",
                command: cmdText.split(" ")[0]
            });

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