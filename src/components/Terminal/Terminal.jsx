import { useTerminal } from '../../hooks/useTerminal';
import { TerminalWindow } from '../ui/terminal-window';
import { TerminalInput } from './TerminalInput';
import { TerminalOutput } from './TerminalOutput';
export const Terminal = () => {
    const {
        history,
        input,
        setInput,
        handleKeyDown,
        isLoading,
        terminalEndRef,
        saveToLocal
    } = useTerminal();


    
    return (
        <TerminalWindow className="h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 p-2 scroll-smooth">
                {/* Intro Message */}
                <div className="mb-4 text-white/60">
                    Welcome to CherryDB v1.0.0
                    <br />
                    Type <span className="text-green-400">'HELP'</span> to see commands.
                    <br />
                </div>

                {/* History */}
                {history.map((entry) => (
                    <TerminalOutput key={entry.id} entry={entry} />
                ))}

                {/* Input */}
                <TerminalInput
                    input={input}
                    onInputChange={setInput}
                    onKeyDown={handleKeyDown}
                    isLoading={isLoading}
                    saveToLocal={saveToLocal}
                />

                <div ref={terminalEndRef} className="h-1" />
            </div>
        </TerminalWindow>
    );
};
