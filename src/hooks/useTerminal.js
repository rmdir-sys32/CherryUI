import { useCallback, useEffect, useRef, useState } from 'react';
import { executeCommand } from '../services/api';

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

    const runCommand = useCallback(async (cmdText) => {
        if (!cmdText.trim()) return;
        setInput('');
        // Add to internal history for Up/Down arrow navigation
        commandHistoryRef.current.push(cmdText);
        setCommandIndex(-1);

        const newEntry = {
            id: Date.now().toString(),
            command: cmdText,
            timestamp: new Date(),
            response: {
                success: "false", output: "", type: "error"
            },
        };

        setHistory(prev => [...prev, newEntry]);
        setIsLoading(true);

        // Execute via API
        const response = await executeCommand(cmdText);

        if (response == null || response.success == false) {

            setHistory(prev =>
                prev.map(entry =>
                    entry.id === newEntry.id
                        ? { ...entry, response }
                        : entry
                )
            );

            setIsLoading(false)
            return;
        }

        setHistory(prev =>
            prev.map(entry =>
                entry.id === newEntry.id
                    ? { ...entry, response }
                    : entry
            )
        );
        setIsLoading(false);

    }, []);

    const saveToLocal = async (cmdText) => {
        const newEntry = {
            id: Date.now().toString(),
            command: cmdText,
            timestamp: new Date(),
            response: {
                success: "false", output: "", type: "error"
            },
        };

        setHistory(prev => [...prev, newEntry]);
    }

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            runCommand(input);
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
    }, [input, commandIndex, runCommand]);

    const clearHistory = useCallback(() => {
        setHistory([]);
        commandHistoryRef.current = [];
        setCommandIndex(-1);
    }, []);

    return {
        history,
        input,
        setInput,
        runCommand,
        handleKeyDown,
        isLoading,
        clearHistory,
        terminalEndRef
    };
};
