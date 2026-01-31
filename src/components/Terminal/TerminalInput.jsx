import { useEffect, useRef } from "react";

export const TerminalInput = ({ input, onInputChange, onKeyDown, isLoading, isConnected }) => {
    const inputRef = useRef(null);

    useEffect(() => {
        // Keep focus on input
        const focusInput = () => inputRef.current?.focus();
        focusInput();
        window.addEventListener('click', focusInput);
        return () => window.removeEventListener('click', focusInput);
    }, [inputRef]);

    return (
        <div className="flex gap-2 mt-2">
            <span className="text-pink-500 font-bold">➜</span>
            <input

                type="text"
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                onKeyDown={onKeyDown}
                disabled={isLoading}
                className="flex-1 bg-transparent border-none outline-none text-white/90 placeholder-white/30"
                placeholder={isLoading ? "Processing..." : isConnected ? "Type a command..." : "Disconnected"}
                autoComplete="off"
                spellCheck="false"
            />
        </div>
    );
};
